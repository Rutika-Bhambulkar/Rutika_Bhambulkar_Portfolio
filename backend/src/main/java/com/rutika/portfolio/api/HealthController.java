package com.rutika.portfolio.api;
import java.util.Map;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api")
public class HealthController {
 @GetMapping("/health")
 Map<String,String> health(){
  return Map.of("status","UP","service","ask-rutika-ai","version","1.0.0");
 }
}
