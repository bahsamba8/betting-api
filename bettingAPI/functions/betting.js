const express = require('express')
const serverless = require('serverless-http')
const axios = require('axios')
const cheerio = require('cheerio')
const app = express()
const router = express.Router()

router.get('/', (req, res) => {
    res.json('Welcome to the betting API')
})

router.get('/:sport', async (req, res) => {
    const sport = req.params.sport
    const url = `https://sports.williamhill.com/betting/en-gb/${sport}`

    try {
        const response = await axios.get(url)
        const $ = cheerio.load(response.data)

        const dividendData = []
        $('span').each(function () {
            dividendData.push({ data: $(this).text() })
        })

        const parsedData = []
        for (let i = 0; i < dividendData.length; i += 9) {
            parsedData.push({
                ExDivDate: dividendData[i]?.data || '',
                Amount: dividendData[i + 1]?.data || '',
                DeclarationDate: dividendData[i + 5]?.data || '',
                RecordDate: dividendData[i + 6]?.data || '',
                PaymentDate: dividendData[i + 7]?.data || ''
            })
        }

        res.json(parsedData)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Failed to fetch data' })
    }
})

app.use('/.netlify/functions/betting', router)
module.exports.handler = serverless(app)
