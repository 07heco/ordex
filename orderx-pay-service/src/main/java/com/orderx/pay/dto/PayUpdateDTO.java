package com.orderx.pay.dto;

import lombok.Data;

@Data
public class PayUpdateDTO {
    private Long id;
    private String payStatus;
    private String transactionId;
}
