package com.orderx.order.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "orderx-user-service", url = "http://localhost:8082")
public interface UserServiceFeign {

    @PostMapping("/api/user/points/update")
    boolean updatePoints(@RequestParam("userId") Long userId, @RequestParam("points") Integer points);

    @GetMapping("/api/user/points/{userId}")
    Integer getPoints(@PathVariable("userId") Long userId);
}
