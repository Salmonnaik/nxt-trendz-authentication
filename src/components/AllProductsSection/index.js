import {Component} from 'react'
import Cookies from 'js-cookie'

import ProductCard from '../ProductCard'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class AllProductsSection extends Component {
  state = {
    productsList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getProducts()
  }

  getProducts = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const apiUrl = 'https://apis.ccbp.in/products'
    const jwtToken = Cookies.get('jwt_token')

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)

    if (response.ok === true) {
      const data = await response.json()
      const updatedData = data.products.map(each => ({
        id: each.id,
        title: each.title,
        price: each.price,
        imageUrl: each.image_url,
        rating: each.rating,
        brand: each.brand,
      }))

      this.setState({
        productsList: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {productsList} = this.state

    return (
      <ul className="products-list">
        {productsList.map(product => (
          <ProductCard key={product.id} productData={product} />
        ))}
      </ul>
    )
  }

  renderProducts = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.inProgress:
        return <p>Loading...</p>
      case apiStatusConstants.failure:
        return <p>Something went wrong</p>
      default:
        return null
    }
  }

  render() {
    return (
      <div>
        <h1 className="products-list-heading">All Products</h1>
        {this.renderProducts()}
      </div>
    )
  }
}

export default AllProductsSection
