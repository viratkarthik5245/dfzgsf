package com.bankofapis.common.model;
import java.math.BigDecimal;
public record AccountSummary(Long id, String bankName, String accountNumberMasked, BigDecimal balance) {}
