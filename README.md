# Activité Pratique Angular 19 — Gestion de Produits

Application Standalone Angular 19 (`inset-app`) connectée à un backend Spring Boot (`products-service`) sur le port **8083**.

## Prérequis

- Node.js 18+
- Java 17+
- Ports libres : `4200` (Angular) et `8083` (Spring Boot)

## Démarrer le backend

```bash
cd products-service
./mvnw.cmd spring-boot:run
```

API REST : [http://localhost:8083/products](http://localhost:8083/products)  
CORS : `@CrossOrigin("*")` sur `ProductRestAPI`.

## Démarrer le frontend

```bash
cd inset-app
npm install
npx ng serve
```

Application : [http://localhost:4200](http://localhost:4200)

## Fonctionnalités

- Architecture Standalone, Bootstrap 5 et Bootstrap Icons
- Routage Home / Products
- Liste des produits via HttpClient et Observables
- Suppression d'un produit
- Formulaire d'ajout
- Bascule du statut `selected` (PUT)
- Filtre de recherche en temps réel
