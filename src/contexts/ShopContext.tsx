import React, { createContext, useState } from 'react'
import type { CartItem } from '../types/CartItem'
import type { Product } from '../types/Product'

type ShopContextType = {
	products: Product[]
	loading: boolean
	cart: CartItem[]
	addToCart: (product: Product, quantity: number) => void
	setProducts: React.Dispatch<React.SetStateAction<Product[]>>
	setLoading: React.Dispatch<React.SetStateAction<boolean>>
	setCart: React.Dispatch<React.SetStateAction<CartItem[]>>
}

export const ShopContext = createContext<ShopContextType | null>(null)

export function ShopProvider({ children }: { children: React.ReactNode }) {
	//
	const [products, setProducts] = useState<Product[]>([])
	const [cart, setCart] = useState<CartItem[]>([])
	const [loading, setLoading] = useState<boolean>(true)
	//
	function addToCart(product: Product, quantity: number) {
		setCart(prev => {
			const existing = prev.find(item => item.id === product.id)
			if (existing) {
				return prev.map(item =>
					item.id === product.id
						? { ...item, quantity: item.quantity + quantity }
						: item
				)
			} else {
				return [...prev, { ...product, quantity }]
			}
		})
	}
	//
	return (
		<ShopContext.Provider
			value={{
				products,
				loading,
				cart,
				addToCart,
				setProducts,
				setLoading,
				setCart,
			}}
		>
			{children}
		</ShopContext.Provider>
	)
}
