import { NextRequest, NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';
import { ESP32DataRequest } from '@/types/sensor';

export async function POST(request: NextRequest) {
  try {
    const body: ESP32DataRequest = await request.json();
    
    // Validate the required fields
    if (typeof body.temperature !== 'number' || 
        typeof body.humidity !== 'number' || 
        typeof body.terang !== 'boolean') {
      return NextResponse.json(
        { error: 'Invalid data format. Expected temperature (number), humidity (number), and terang (boolean).' },
        { status: 400 }
      );
    }
    
    // Insert data into Supabase
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('sensor_data')
      .insert([
        {
          temperature: body.temperature,
          humidity: body.humidity,
          terang: body.terang,
          created_at: new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" })
        }
      ])
      .select();
    
    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to save data to database' },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { 
        message: 'Data saved successfully',
        data: data[0]
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Get the latest sensor data
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('sensor_data')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1);
    
    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch data from database' },
        { status: 500 }
      );
    }
    
    if (data.length === 0) {
      return NextResponse.json(
        { message: 'No data found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { data: data[0] },
      { status: 200 }
    );
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}