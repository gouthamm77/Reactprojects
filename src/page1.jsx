import React, { Component } from 'react'
import axios from 'axios'
import './CSS/page1.css'

export default class Page1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      city: '',
      weather: null,
      error: null
    };
  }

  handleChange = (e) => {
    this.setState({ city: e.target.value });
  };

  getWeather = () => {
    const apiKey = a6b840a5e2bd0cff9322058d46dd685d;
    axios
      .get(`https://api.openweathermap.org/data/2.5/weather?q=${this.state.city}&appid=${apiKey}&units=metric`)
      .then((res) => {
        this.setState({ weather: res.data, error: null });
      })
      .catch((err) => {
        this.setState({ error: 'Failed to fetch weather data. Please check the city name and try again.' });
      });
  };

  render() {
    return (
      <div className="weather-app">
        <h1>Weather App</h1>
        <input type="text" placeholder="Enter city name" onChange={this.handleChange} />
        <button onClick={this.getWeather}>Get Weather</button>

        {this.state.error && (
          <div className="error">
            <p>{this.state.error}</p>
          </div>
        )}

        {this.state.weather && (
          <div className="weather-info">
            <h2>{this.state.weather.name}</h2>
            <p>Temperature: {this.state.weather.main.temp}°C</p>
            <p>{this.state.weather.weather[0].description}</p>
          </div>
        )}
      </div>
    )
  }
}