import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: Product[] | undefined;
  keyword: string = '';
  errorMessage: string = '';
  newProduct: Product = this.emptyProduct();

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits :', err);
        this.errorMessage = "Impossible de charger le catalogue. Vérifiez que le backend Spring Boot est démarré sur le port 8083.";
        this.products = [];
      }
    });
  }

  get filteredProducts(): Product[] {
    if (!this.products) {
      return [];
    }
    const search = this.keyword.trim().toLowerCase();
    if (!search) {
      return this.products;
    }
    return this.products.filter(p => p.name.toLowerCase().includes(search));
  }

  handleDelete(p: Product) {
    const conf = confirm('Voulez-vous vraiment supprimer ' + p.name + ' ?');
    if (conf) {
      this.productService.deleteProduct(p).subscribe({
        next: () => {
          this.getProducts();
        },
        error: (err) => {
          console.error('Erreur de suppression :', err);
        }
      });
    }
  }

  handleAddProduct() {
    if (!this.newProduct.name.trim() || this.newProduct.price <= 0) {
      return;
    }
    this.productService.saveProduct(this.newProduct).subscribe({
      next: () => {
        this.newProduct = this.emptyProduct();
        this.getProducts();
      },
      error: (err) => {
        console.error("Erreur lors de l'ajout du produit :", err);
      }
    });
  }

  handleToggleSelected(p: Product) {
    const updated: Product = { ...p, selected: !p.selected };
    this.productService.updateProduct(updated).subscribe({
      next: () => {
        this.getProducts();
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour du statut :', err);
      }
    });
  }

  private emptyProduct(): Product {
    return { name: '', price: 0, quantity: 1, selected: false };
  }
}
