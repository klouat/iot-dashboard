`# Testing the IoT Dashboard API with Postman

This guide explains how to test the API endpoints using Postman before connecting your ESP32 device.

## Prerequisites

1. Make sure your Next.js application is running (`npm run dev`)
2. Have Postman installed on your computer
3. Ensure your Supabase configuration is set up correctly

## API Endpoints

### 1. POST /api/sensor-data
This endpoint receives sensor data (simulating ESP32 data)

**Request Configuration:**
- Method: POST
- URL: `http://localhost:3000/api/sensor-data`
- Headers: 
  - Content-Type: `application/json`

**Request Body (raw JSON):**
```json
{
  "temperature": 25.5,
  "humidity": 60,
  "terang": true
}
```

**Expected Response (201 Created):**
```json
{
  "message": "Data saved successfully",
  "data": {
    "id": 1,
    "temperature": 25.5,
    "humidity": 60,
    "terang": true,
    "created_at": "2023-11-04T06:35:00.000Z"
  }
}
```

### 2. GET /api/sensor-data
This endpoint retrieves the most recent sensor reading

**Request Configuration:**
- Method: GET
- URL: `http://localhost:3000/api/sensor-data`

**Expected Response (200 OK):**
```json
{
  "data": {
    "id": 1,
    "temperature": 25.5,
    "humidity": 60,
    "terang": true,
    "created_at": "2023-11-04T06:35:00.000Z"
  }
}
```

**If no data exists (404 Not Found):**
```json
{
  "message": "No data found"
}
```

### 3. GET /api/sensor-data/history
This endpoint retrieves sensor data for a specific date

**Request Configuration:**
- Method: GET
- URL: `http://localhost:3000/api/sensor-data/history?date=2023-11-04`
  - Replace the date with the current date or any date you have data for

**Expected Response (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "time": "06:35",
      "date": "Nov 4",
      "temperature": 25.5,
      "humidity": 60,
      "lightIntensity": 800,
      "terang": true,
      "created_at": "2023-11-04T06:35:00.000Z"
    },
    {
      "id": 2,
      "time": "06:40",
      "date": "Nov 4",
      "temperature": 26.0,
      "humidity": 58,
      "lightIntensity": 800,
      "terang": true,
      "created_at": "2023-11-04T06:40:00.000Z"
    }
  ]
}
```

## Step-by-Step Testing Guide

### Step 1: Start Your Application
```bash
npm run dev
```

### Step 2: Test Sending Data (POST Request)
1. Open Postman
2. Create a new request
3. Set the method to POST
4. Enter the URL: `http://localhost:3000/api/sensor-data`
5. Go to the Headers tab and add:
   - Key: `Content-Type`
   - Value: `application/json`
6. Go to the Body tab, select "raw" and choose "JSON" from the dropdown
7. Enter the JSON payload:
   ```json
   {
     "temperature": 25.5,
     "humidity": 60,
     "terang": true
   }
   ```
8. Click "Send"

### Step 3: Verify Data Was Saved
1. Create a new request in Postman
2. Set the method to GET
3. Enter the URL: `http://localhost:3000/api/sensor-data`
4. Click "Send"
5. You should see the data you just posted

### Step 4: Test Multiple Data Points
Repeat Step 2 with different values to simulate multiple readings:
```json
{
  "temperature": 26.2,
  "humidity": 58,
  "terang": false
}
```

### Step 5: Test Historical Data
1. Create a new request in Postman
2. Set the method to GET
3. Enter the URL: `http://localhost:3000/api/sensor-data/history?date=2023-11-04`
   - Replace with today's date
4. Click "Send"
5. You should see all the data points you've created

### Step 6: Check Your Dashboard
1. Open your browser to `http://localhost:3000`
2. You should see the data you've sent via Postman displayed on the dashboard
3. The data will refresh automatically every 30 seconds

## Common Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid data format. Expected temperature (number), humidity (number), and terang (boolean)."
}
```
This occurs if your JSON has incorrect data types.

### 500 Internal Server Error
```json
{
  "error": "Failed to save data to database"
}
```
This usually indicates a problem with your Supabase configuration.

## Testing Different Scenarios

### Test with Bright Light (terang: true)
```json
{
  "temperature": 27.5,
  "humidity": 55,
  "terang": true
}
```

### Test with Dark (terang: false)
```json
{
  "temperature": 23.2,
  "humidity": 65,
  "terang": false
}
```

### Test Edge Cases
```json
{
  "temperature": 0,
  "humidity": 100,
  "terang": true
}
```

## Creating a Postman Collection

To save these tests for future use:

1. In Postman, click "New" → "Collection"
2. Name it "IoT Dashboard API"
3. Add the three requests described above
4. Save the collection

Now you can easily re-run these tests anytime!