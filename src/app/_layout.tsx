import { ClerkProvider } from '@clerk/expo'
import { tokenCache } from '@clerk/expo/token-cache'
import { ThemeProvider } from '@/providers/theme-provider';
import { Stack, usePathname } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import Pending from '@expo/material-symbols/pending.xml';
import { useFonts } from 'expo-font';
import { Provider } from 'react-redux';
import { store } from '@/redux/store';

SplashScreen.preventAutoHideAsync();

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!
console.log("CLERK KEY:", publishableKey);

if (!publishableKey) {
  throw new Error('Add your Clerk Publishable Key to the .env file')
}

export default function TabLayout() {

    const path = usePathname();

    const Title = useMemo(()=>(
      path === "/StockRequest" ? "Stock Request"
     : path === "/Distributions" ? "Distributions" : "Run History"
    ), [path]);

    {/*
    const Title =
     path === "/StockRequest" ? "Stock Request"
     : path === "/Distributions" ? "Distributions" : "Run History";
    */}

    const [loaded, error] = useFonts({
      'Raleway-Regular': require('@/assets/fonts/Raleway-Regular.ttf'),
      'Raleway-SemiBold': require('@/assets/fonts/Raleway-SemiBold.ttf'),
      });

      useEffect(() => {
        if (loaded || error) {
          SplashScreen.hideAsync();
        }
      }, [loaded, error]);

      if (!loaded && !error) {
        return null;
      }

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>

      <Provider store={store}>
        <ThemeProvider>
          <Stack>
            <Stack.Screen name='index' 
            options={{
              headerShown: false
            }}/>

            <Stack.Screen name='(tab)' 
            options={{
              headerTitle: Title,
              headerStyle: {
                backgroundColor: '#272727'
              }
            }}>
              <Stack.Toolbar placement='right'>
                <Stack.Toolbar.Menu icon={Pending}>
                  <Stack.Toolbar.MenuAction>
                    Open menu
                  </Stack.Toolbar.MenuAction>
                </Stack.Toolbar.Menu>
              </Stack.Toolbar>
            </Stack.Screen>

            <Stack.Screen name='NewRequest' 
            options={{
              headerTitle: 'New Request',
              headerBackButtonDisplayMode: 'minimal',
              headerStyle: {
                backgroundColor: '#272727'
              }
            }}/>

            <Stack.Screen name='PastRequests' 
            options={{
              headerTitle: 'Past Requests',
              headerBackButtonDisplayMode: 'minimal',
              headerStyle: {
                backgroundColor: '#272727'
              }
            }}/>

            <Stack.Screen name='RequestDetails' 
            options={{
              headerTitle: 'Request Details',
              headerBackButtonDisplayMode: 'minimal',
              headerStyle: {
                backgroundColor: '#272727'
              }
            }}/>

          </Stack>

            
        </ThemeProvider>
      </Provider>

    </ClerkProvider>
  );
}
