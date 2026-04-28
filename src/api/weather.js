import axios from 'axios'

const weatherService = {
    weatherCodes: {
        sunny: [1000],
        partlyCloudy: [1003],
        cloudy: [1006, 1009],
        fog: [1030, 1135, 1147],
        rain: [1063, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246],
        thunderstorm: [1087, 1273, 1276, 1279, 1282],
        snow: [1066, 1069, 1072, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252, 1255, 1258, 1261, 1264, 1279, 1282]
    },

    weatherTextMap: {
        sunny: '晴天',
        partlyCloudy: '多云',
        cloudy: '阴天',
        fog: '雾',
        rain: '下雨',
        thunderstorm: '雷雨',
        snow: '下雪'
    },

    timeOfDayMap: {
        morning: '早晨',
        day: '白天',
        afternoon: '傍晚',
        night: '夜晚'
    },

    codeToWeather(code) {
        for (const [weather, codes] of Object.entries(this.weatherCodes)) {
            if (codes.includes(code)) {
                return weather
            }
        }
        return 'sunny'
    },

    async getWeatherByCoords(lat, lon, apiKey = null) {
        try {
            if (apiKey) {
                const response = await axios.get(
                    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}&aqi=no`
                )
                const conditionCode = response.data.current.condition.code
                const weather = this.codeToWeather(conditionCode)
                
                return {
                    success: true,
                    data: {
                        weather: weather,
                        temp: response.data.current.temp_c,
                        condition: response.data.current.condition.text,
                        humidity: response.data.current.humidity,
                        wind: response.data.current.wind_kph
                    }
                }
            } else {
                return {
                    success: false,
                    message: '未配置天气API密钥，使用模拟天气数据'
                }
            }
        } catch (error) {
            console.error('获取天气失败:', error)
            return {
                success: false,
                message: error.message
            }
        }
    },

    async getWeatherByCity(city, apiKey = null) {
        try {
            if (apiKey) {
                const response = await axios.get(
                    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
                )
                const conditionCode = response.data.current.condition.code
                const weather = this.codeToWeather(conditionCode)
                
                return {
                    success: true,
                    data: {
                        weather: weather,
                        temp: response.data.current.temp_c,
                        condition: response.data.current.condition.text,
                        humidity: response.data.current.humidity,
                        wind: response.data.current.wind_kph
                    }
                }
            } else {
                return {
                    success: false,
                    message: '未配置天气API密钥，使用模拟天气数据'
                }
            }
        } catch (error) {
            console.error('获取天气失败:', error)
            return {
                success: false,
                message: error.message
            }
        }
    }
}

export default weatherService
