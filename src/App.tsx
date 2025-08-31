import './App.css'
import { ShopProvider } from './contexts/ShopContext'
import ShopPage from './pages/ShopPage'

function App() {
	return (
		<ShopProvider>
			<ShopPage />
		</ShopProvider>
	)
}

export default App
