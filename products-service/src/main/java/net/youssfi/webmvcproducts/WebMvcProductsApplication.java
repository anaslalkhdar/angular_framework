package net.youssfi.webmvcproducts;

import net.youssfi.webmvcproducts.entities.Product;
import net.youssfi.webmvcproducts.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class WebMvcProductsApplication {

    public static void main(String[] args) {
        SpringApplication.run(WebMvcProductsApplication.class, args);
    }
    @Bean
    CommandLineRunner commandLineRunner(ProductRepository productRepository){
       return args -> {
           productRepository.save(Product.builder().name("Ordinateur Portable").price(1300).quantity(11).selected(true).build());
           productRepository.save(Product.builder().name("Imprimante Multifonction").price(300).quantity(8).selected(false).build());
           productRepository.save(Product.builder().name("Smartphone 5G").price(800).quantity(20).selected(true).build());
           productRepository.findAll().forEach(p->{
               System.out.println(p.toString());
           });
       } ;
    }

}
