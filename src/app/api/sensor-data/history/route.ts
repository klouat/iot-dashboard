import { NextRequest, NextResponse } from 'next/server';
import { getSupabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    
    if (!date) {
      return NextResponse.json(
        { error: 'Date parameter is required' },
        { status: 400 }
      );
    }
    
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);
    
    // Fetch data for specified date range
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('sensor_data')
      .select('*')
      .gte('created_at', startDate.toISOString())
      .lte('created_at', endDate.toISOString())
      .order('created_at', { ascending: true });
    
    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch data from database' },
        { status: 500 }
      );
    }
    

    const transformedData = data.map((item: any) => {
      const createdDate = new Date(item.created_at);
      return {
        id: item.id,
        time: createdDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        date: createdDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        temperature: item.temperature,
        humidity: item.humidity,
        lightIntensity: item.terang ? 800 : 50, // Convert boolean to lux value for chart compatibility
        terang: item.terang,
        created_at: item.created_at
      };
    });
    
    return NextResponse.json(
      { data: transformedData },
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