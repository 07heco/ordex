package com.orderx.gateway.filter;

import com.orderx.gateway.service.RedisSessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Mono;

import java.util.Arrays;
import java.util.List;

@Component
public class LoginCheckFilter extends AbstractGatewayFilterFactory<LoginCheckFilter.Config> {

    private final RedisSessionService redisSessionService;

    @Autowired
    public LoginCheckFilter(RedisSessionService redisSessionService) {
        super(Config.class);
        this.redisSessionService = redisSessionService;
    }

    @Override
    public GatewayFilter apply(Config config) {
        return (exchange, chain) -> {
            // 跳过不需要登录的路径
            String path = exchange.getRequest().getPath().value();
            if (config.getExcludePaths().stream().anyMatch(path::startsWith)) {
                return chain.filter(exchange);
            }

            // 从请求头或Cookie中获取会话ID
            String sessionId = exchange.getRequest().getHeaders().getFirst("Session-ID");
            if (sessionId == null) {
                // 尝试从Cookie中获取
                List<String> cookies = exchange.getRequest().getHeaders().get("Cookie");
                if (cookies != null) {
                    for (String cookie : cookies) {
                        if (cookie.contains("sessionId=")) {
                            sessionId = cookie.split("sessionId=")[1].split(";" )[0];
                            break;
                        }
                    }
                }
            }

            if (sessionId == null) {
                return unauthorized(exchange.getResponse());
            }

            // 创建最终变量以在lambda表达式中使用
            final String finalSessionId = sessionId;

            // 检查会话是否有效
            return redisSessionService.isSessionValid(finalSessionId)
                    .flatMap(valid -> {
                        if (!valid) {
                            return unauthorized(exchange.getResponse());
                        }
                        // 获取用户ID
                        return redisSessionService.getUserId(finalSessionId)
                                .flatMap(userId -> {
                                    // 检查用户是否在黑名单中
                                    return redisSessionService.isInBlacklist(userId)
                                            .flatMap(inBlacklist -> {
                                                if (inBlacklist) {
                                                    return forbidden(exchange.getResponse());
                                                }
                                                // 刷新会话过期时间
                                                return redisSessionService.refreshSession(finalSessionId)
                                                        .then(chain.filter(exchange));
                                            });
                                });
                    });
        };
    }

    private Mono<Void> unauthorized(ServerHttpResponse response) {
        response.setStatusCode(HttpStatus.UNAUTHORIZED);
        return response.setComplete();
    }

    private Mono<Void> forbidden(ServerHttpResponse response) {
        response.setStatusCode(HttpStatus.FORBIDDEN);
        return response.setComplete();
    }

    public static class Config {
        private List<String> excludePaths;

        public List<String> getExcludePaths() {
            return excludePaths;
        }

        public void setExcludePaths(List<String> excludePaths) {
            this.excludePaths = excludePaths;
        }
    }
}
