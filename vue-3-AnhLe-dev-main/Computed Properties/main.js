const app = Vue.createApp({
    data() {
        return {
            cart:0,
            product: 'Socks',
            brand: 'Vue Mastery',
            selectedVariant: 0,
            // selectedVariant lưu trữ index (0 hoặc 1) của variant đang được chọn/hover
            details: ['50% cotton', '30% wool', '20% polyester'],
            variants: [
              { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50 },
              { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 0 },
            ],
            // solution
            onSale: true
            // solution
        }
    },
    methods: {
        addToCart() {
            this.cart += 1
        },
        updateVariant(index) {
            this.selectedVariant = index
        }
    },
    computed:
    /**
     * Kết hợp brand và product. 
     * Tự động cập nhật nếu brand hoặc product thay đổi.
     */
     {
        title() {
            return this.brand + ' ' + this.product
        },
        /**
     * Trả về đường dẫn ảnh tương ứng với variant đang được chọn.
     * Dựa trên giá trị của selectedVariant.
     */
        image() {
            return this.variants[this.selectedVariant].image
        },
        inStock() {
            return this.variants[this.selectedVariant].quantity
        },
        /**
     * Trả về giá trị boolean hoặc số lượng dựa trên variant đang được chọn.
     * Vue sẽ coi 0 là false (Out of Stock) và số dương là true (In Stock).
     */
        // solution
        sale() {
            if (this.onSale) {
                return this.brand + ' ' + this.product + ' is on sale.'
            }
            return ''
        }
        // solution
    }
})

// Lê Dức Anh 

