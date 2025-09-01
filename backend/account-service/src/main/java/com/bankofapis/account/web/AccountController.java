package com.bankofapis.account.web;
import com.bankofapis.common.model.AccountSummary;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {
  @GetMapping
  public ResponseEntity<List<AccountSummary>> list(){
    return ResponseEntity.ok(List.of(
      new AccountSummary(1L,"Acme Bank","****1234", new BigDecimal("12500.00")),
      new AccountSummary(2L,"Zenith Bank","****9876", new BigDecimal("845.20"))
    ));
  }
  @GetMapping("/{id}")
  public ResponseEntity<AccountSummary> get(@PathVariable Long id){
    return ResponseEntity.ok(new AccountSummary(id,"Acme Bank","****1234", new BigDecimal("12500.00")));
  }
  @GetMapping("/{id}/statements")
  public ResponseEntity<List<Object>> statements(@PathVariable Long id){
    return ResponseEntity.ok(List.of(
      new Object(){ public final String date="2025-08-30"; public final String type="DEBIT"; public final String amount="250.00"; },
      new Object(){ public final String date="2025-08-29"; public final String type="CREDIT"; public final String amount="500.00"; }
    ));
  }
}
