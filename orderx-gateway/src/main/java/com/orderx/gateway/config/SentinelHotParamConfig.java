package com.orderx.gateway.config;

import com.alibaba.csp.sentinel.slots.block.RuleConstant;
import com.alibaba.csp.sentinel.slots.block.flow.FlowRule;
import com.alibaba.csp.sentinel.slots.block.flow.FlowRuleManager;
import com.alibaba.csp.sentinel.slots.block.flow.param.ParamFlowRule;
import com.alibaba.csp.sentinel.slots.block.flow.param.ParamFlowRuleManager;
import com.alibaba.csp.sentinel.slots.block.flow.param.ParamFlowItem;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;

import javax.annotation.PostConstruct;
import java.util.ArrayList;
import java.util.List;

@Configuration
@ConditionalOnProperty(name = "sentinel.enabled", havingValue = "true", matchIfMissing = false)
public class SentinelHotParamConfig {

    @PostConstruct
    public void initHotParamRules() {
        // 初始化热点参数规则
        initParamFlowRules();
        // 初始化集群流控规则
        initClusterFlowRules();
    }

    private void initParamFlowRules() {
        List<ParamFlowRule> rules = new ArrayList<>();
        
        // 订单服务热点参数限流规则
        ParamFlowRule orderRule = new ParamFlowRule();
        orderRule.setResource("order-service");
        orderRule.setParamIdx(0); // 参数索引
        orderRule.setCount(5); // QPS 阈值
        orderRule.setGrade(RuleConstant.FLOW_GRADE_QPS);
        orderRule.setDurationInSec(1); // 统计时间窗口（秒）
        
        // 添加热点参数例外项
        List<ParamFlowItem> paramFlowItems = new ArrayList<>();
        ParamFlowItem item = new ParamFlowItem();
        item.setObject(String.valueOf(1001)); // 热点参数值
        item.setCount(10); // 热点参数的 QPS 阈值
        paramFlowItems.add(item);
        orderRule.setParamFlowItemList(paramFlowItems);
        
        rules.add(orderRule);
        
        // 支付服务热点参数限流规则
        ParamFlowRule paymentRule = new ParamFlowRule();
        paymentRule.setResource("payment-service");
        paymentRule.setParamIdx(0);
        paymentRule.setCount(3);
        paymentRule.setGrade(RuleConstant.FLOW_GRADE_QPS);
        paymentRule.setDurationInSec(1);
        rules.add(paymentRule);
        
        ParamFlowRuleManager.loadRules(rules);
    }

    private void initClusterFlowRules() {
        List<FlowRule> rules = new ArrayList<>();
        
        // 订单服务集群流控规则
        FlowRule orderClusterRule = new FlowRule();
        orderClusterRule.setResource("order-service");
        orderClusterRule.setCount(20); // 集群总 QPS 阈值
        orderClusterRule.setGrade(RuleConstant.FLOW_GRADE_QPS);
        orderClusterRule.setClusterMode(true); // 开启集群模式
        rules.add(orderClusterRule);
        
        // 支付服务集群流控规则
        FlowRule paymentClusterRule = new FlowRule();
        paymentClusterRule.setResource("payment-service");
        paymentClusterRule.setCount(10);
        paymentClusterRule.setGrade(RuleConstant.FLOW_GRADE_QPS);
        paymentClusterRule.setClusterMode(true);
        rules.add(paymentClusterRule);
        
        FlowRuleManager.loadRules(rules);
    }
}
