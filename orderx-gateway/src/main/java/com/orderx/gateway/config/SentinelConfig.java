package com.orderx.gateway.config;

import com.alibaba.csp.sentinel.adapter.gateway.common.SentinelGatewayConstants;
import com.alibaba.csp.sentinel.adapter.gateway.common.api.ApiDefinition;
import com.alibaba.csp.sentinel.adapter.gateway.common.api.ApiPathPredicateItem;
import com.alibaba.csp.sentinel.adapter.gateway.common.api.ApiPredicateItem;
import com.alibaba.csp.sentinel.adapter.gateway.common.api.GatewayApiDefinitionManager;
import com.alibaba.csp.sentinel.adapter.gateway.common.rule.GatewayFlowRule;
import com.alibaba.csp.sentinel.adapter.gateway.common.rule.GatewayRuleManager;
import com.alibaba.csp.sentinel.adapter.gateway.sc.SentinelGatewayFilter;
import com.alibaba.csp.sentinel.adapter.gateway.sc.exception.SentinelGatewayBlockExceptionHandler;
import com.alibaba.csp.sentinel.slots.block.RuleConstant;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.codec.ServerCodecConfigurer;
import org.springframework.web.reactive.result.view.ViewResolver;

import javax.annotation.PostConstruct;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Configuration
@ConditionalOnProperty(name = "sentinel.enabled", havingValue = "true", matchIfMissing = false)
public class SentinelConfig {

    @Value("${sentinel.flow-rules[0].resource}")
    private String orderServiceResource;

    @Value("${sentinel.flow-rules[0].count}")
    private int orderServiceCount;

    @Value("${sentinel.flow-rules[1].resource}")
    private String paymentServiceResource;

    @Value("${sentinel.flow-rules[1].count}")
    private int paymentServiceCount;

    @PostConstruct
    public void init() {
        // 初始化 API 定义
        initApiDefinitions();
        // 初始化流控规则
        initGatewayFlowRules();
    }

    private void initApiDefinitions() {
        Set<ApiDefinition> definitions = new HashSet<>();
        
        // 订单服务 API 定义
        ApiDefinition orderApi = new ApiDefinition("order-api")
                .setPredicateItems(new HashSet<ApiPredicateItem>() {
                    {
                        add(new ApiPathPredicateItem().setPattern("/api/order/**"));
                    }
                });
        
        // 支付服务 API 定义
        ApiDefinition paymentApi = new ApiDefinition("payment-api")
                .setPredicateItems(new HashSet<ApiPredicateItem>() {
                    {
                        add(new ApiPathPredicateItem().setPattern("/api/payment/**"));
                    }
                });
        
        // 用户服务 API 定义
        ApiDefinition userApi = new ApiDefinition("user-api")
                .setPredicateItems(new HashSet<ApiPredicateItem>() {
                    {
                        add(new ApiPathPredicateItem().setPattern("/api/user/**"));
                    }
                });
        
        definitions.add(orderApi);
        definitions.add(paymentApi);
        definitions.add(userApi);
        
        GatewayApiDefinitionManager.loadApiDefinitions(definitions);
    }

    private void initGatewayFlowRules() {
        Set<GatewayFlowRule> rules = new HashSet<>();
        
        // 订单服务流控规则
        rules.add(new GatewayFlowRule(orderServiceResource)
                .setCount(orderServiceCount)
                .setIntervalSec(1)
                .setGrade(RuleConstant.FLOW_GRADE_QPS)
                .setResourceMode(SentinelGatewayConstants.RESOURCE_MODE_ROUTE_ID)
        );
        
        // 支付服务流控规则
        rules.add(new GatewayFlowRule(paymentServiceResource)
                .setCount(paymentServiceCount)
                .setIntervalSec(1)
                .setGrade(RuleConstant.FLOW_GRADE_QPS)
                .setResourceMode(SentinelGatewayConstants.RESOURCE_MODE_ROUTE_ID)
        );
        
        // API 级别的流控规则
        rules.add(new GatewayFlowRule("order-api")
                .setCount(15)
                .setIntervalSec(1)
                .setGrade(RuleConstant.FLOW_GRADE_QPS)
                .setResourceMode(SentinelGatewayConstants.RESOURCE_MODE_CUSTOM_API_NAME)
        );
        
        GatewayRuleManager.loadRules(rules);
    }

    @Bean
    @Order(Ordered.HIGHEST_PRECEDENCE)
    public GlobalFilter sentinelGatewayFilter() {
        return new SentinelGatewayFilter();
    }

    @Bean
    @Order(Ordered.HIGHEST_PRECEDENCE)
    public SentinelGatewayBlockExceptionHandler sentinelGatewayBlockExceptionHandler(List<ViewResolver> viewResolvers, ServerCodecConfigurer serverCodecConfigurer) {
        return new SentinelGatewayBlockExceptionHandler(viewResolvers, serverCodecConfigurer);
    }
}
