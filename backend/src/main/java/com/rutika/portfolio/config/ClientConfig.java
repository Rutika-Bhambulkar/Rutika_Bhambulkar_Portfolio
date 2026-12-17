package com.rutika.portfolio.config;
import org.springframework.context.annotation.*;import org.springframework.web.client.RestClient;
@Configuration public class ClientConfig {@Bean RestClient restClient(){return RestClient.builder().build();}}