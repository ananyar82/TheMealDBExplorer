package dev.miaoda.themealdb.controller;

import dev.miaoda.themealdb.service.MealService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

@CrossOrigin(origins = {"http://127.0.0.1:5173","http://localhost:5173"})
@RestController
@RequestMapping("/api")
public class MealsController {

  private final MealService service;

  public MealsController(MealService service) {
    this.service = service;
  }

  @GetMapping(value = "/search", produces = MediaType.APPLICATION_JSON_VALUE)
  public Mono<String> search(@RequestParam("q") String q) {
    return service.searchByName(q);
  }

  @GetMapping(value = "/categories", produces = MediaType.APPLICATION_JSON_VALUE)
  public Mono<String> categories() {
    return service.categories();
  }

  @GetMapping(value = "/category/{name}", produces = MediaType.APPLICATION_JSON_VALUE)
  public Mono<String> category(@PathVariable String name) {
    return service.filterByCategory(name);
  }

  @GetMapping(value = "/meal/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
  public Mono<String> meal(@PathVariable String id) {
    return service.getMealById(id);
  }

  @GetMapping(value = "/random", produces = MediaType.APPLICATION_JSON_VALUE)
  public Mono<String> random() {
    return service.randomMeal();
  }
}