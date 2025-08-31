import { useEffect, useContext } from 'react'
import Header from '../components/header/Header'
import { Content } from '../components/content/Content'

import { ShopContext } from '../contexts/ShopContext'

function ShopPage() {
	const contextShopPage = useContext(ShopContext)

	if (!contextShopPage) {
		throw new Error('Контекст не передали')
	}

	const { setProducts, setLoading } = contextShopPage

	useEffect(() => {
		fetch(
			'https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json'
		)
			.then(r => r.json())
			.then(data => {
				setProducts(data)
				setLoading(false)
			})
			.catch(err => {
				console.error(err)
			})
	}, [])

	return (
		<>
			<Header />
			<Content />
		</>
	)
}

export default ShopPage
