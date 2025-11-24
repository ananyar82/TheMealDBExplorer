package dev.miaoda.themealdb.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Service
public class MealService {

  private final WebClient webClient;

  public MealService(@Value("${themealdb.key:1}") String key,
                     @Value("${themealdb.base:https://www.themealdb.com/api/json/v1}") String base) {
    String apiBase = base + "/" + key;
    this.webClient = WebClient.builder().baseUrl(apiBase).build();
  }

  @Cacheable(value = "meals", key = "'search:' + #q")
  public Mono<String> searchByName(String q) {
    return webClient.get().uri(uri -> uri.path("/search.php").queryParam("s", q).build())
      .retrieve().bodyToMono(String.class);
  }

  @Cacheable(value = "meals", key = "'categories'")
  public Mono<String> categories() {
    return webClient.get().uri("/categories.php").retrieve().bodyToMono(String.class);
  }

  @Cacheable(value = "meals", key = "'category:' + #name")
  public Mono<String> filterByCategory(String name) {
    return webClient.get().uri(uri -> uri.path("/filter.php").queryParam("c", name).build())
      .retrieve().bodyToMono(String.class);
  }

  @Cacheable(value = "meals", key = "'meal:' + #id")
  public Mono<String> getMealById(String id) {
    return webClient.get().uri(uri -> uri.path("/lookup.php").queryParam("i", id).build())
      .retrieve().bodyToMono(String.class);
  }

  @Cacheable(value = "meals", key = "'random'")
  public Mono<String> randomMeal() {
    return webClient.get().uri("/random.php").retrieve().bodyToMono(String.class);
  }
}