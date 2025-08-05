import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';

@Controller('products')
export class AppController {
  // Datos simulados de productos para la librería
  private products = [
    {
      id: 1,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      isbn: '978-0132350884',
      price: 39.99,
      category: 'Programming',
      stock: 15,
      description: 'A Handbook of Agile Software Craftsmanship',
      image: '/books/clean-code.jpg',
      featured: true,
      createdAt: new Date('2024-01-01')
    },
    {
      id: 2,
      title: 'JavaScript: The Good Parts',
      author: 'Douglas Crockford',
      isbn: '978-0596517748',
      price: 29.99,
      category: 'Programming',
      stock: 8,
      description: 'The definitive guide to JavaScript',
      image: '/books/js-good-parts.jpg',
      featured: true,
      createdAt: new Date('2024-01-02')
    },
    {
      id: 3,
      title: 'The Pragmatic Programmer',
      author: 'David Thomas',
      isbn: '978-0201616224',
      price: 44.99,
      category: 'Programming',
      stock: 12,
      description: 'Your Journey To Mastery',
      image: '/books/pragmatic-programmer.jpg',
      featured: false,
      createdAt: new Date('2024-01-03')
    },
    {
      id: 4,
      title: 'Design Patterns',
      author: 'Gang of Four',
      isbn: '978-0201633612',
      price: 54.99,
      category: 'Software Architecture',
      stock: 6,
      description: 'Elements of Reusable Object-Oriented Software',
      image: '/books/design-patterns.jpg',
      featured: true,
      createdAt: new Date('2024-01-04')
    },
    {
      id: 5,
      title: 'You Don\'t Know JS',
      author: 'Kyle Simpson',
      isbn: '978-1491924464',
      price: 28.99,
      category: 'Programming',
      stock: 20,
      description: 'Up & Going',
      image: '/books/you-dont-know-js.jpg',
      featured: false,
      createdAt: new Date('2024-01-05')
    }
  ];

  private categories = [
    { id: 1, name: 'Programming', count: 3 },
    { id: 2, name: 'Software Architecture', count: 1 },
    { id: 3, name: 'Web Development', count: 2 },
    { id: 4, name: 'Data Science', count: 0 }
  ];

  @Get('health')
  getHealth(): object {
    return {
      status: 'OK',
      service: 'Product Service',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      totalProducts: this.products.length
    };
  }

  @Get()
  getAllProducts(): object {
    return {
      success: true,
      products: this.products,
      total: this.products.length
    };
  }

  @Get('featured')
  getFeaturedProducts(): object {
    const featured = this.products.filter(p => p.featured);
    return {
      success: true,
      products: featured,
      total: featured.length
    };
  }

  @Get('categories')
  getCategories(): object {
    return {
      success: true,
      categories: this.categories
    };
  }

  @Get('search')
  searchProducts(): object {
    // Por ahora devolvemos todos los productos
    return {
      success: true,
      products: this.products,
      total: this.products.length,
      query: 'todos'
    };
  }

  @Get(':id')
  getProductById(@Param('id') id: string): object {
    const product = this.products.find(p => p.id === parseInt(id));
    
    if (!product) {
      return {
        success: false,
        message: 'Producto no encontrado',
        statusCode: 404
      };
    }

    return {
      success: true,
      product: product
    };
  }

  @Post()
  createProduct(@Body() productData: any): object {
    const newProduct = {
      id: Math.max(...this.products.map(p => p.id)) + 1,
      ...productData,
      createdAt: new Date()
    };

    this.products.push(newProduct);

    return {
      success: true,
      message: 'Producto creado exitosamente',
      product: newProduct
    };
  }

  @Put(':id')
  updateProduct(@Param('id') id: string, @Body() productData: any): object {
    const index = this.products.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) {
      return {
        success: false,
        message: 'Producto no encontrado',
        statusCode: 404
      };
    }

    this.products[index] = { ...this.products[index], ...productData };

    return {
      success: true,
      message: 'Producto actualizado exitosamente',
      product: this.products[index]
    };
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string): object {
    const index = this.products.findIndex(p => p.id === parseInt(id));
    
    if (index === -1) {
      return {
        success: false,
        message: 'Producto no encontrado',
        statusCode: 404
      };
    }

    const deletedProduct = this.products.splice(index, 1)[0];

    return {
      success: true,
      message: 'Producto eliminado exitosamente',
      product: deletedProduct
    };
  }

  @Get(':id/related')
  getRelatedProducts(@Param('id') id: string): object {
    const product = this.products.find(p => p.id === parseInt(id));
    
    if (!product) {
      return {
        success: false,
        message: 'Producto no encontrado',
        statusCode: 404
      };
    }

    // Productos relacionados por categoría
    const related = this.products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 4);

    return {
      success: true,
      products: related,
      total: related.length
    };
  }
}
