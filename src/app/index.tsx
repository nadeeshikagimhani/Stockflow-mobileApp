import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';
import { useColor } from '@/hooks/useColor';
import { useAuth, useSignIn } from '@clerk/expo';
import { Redirect } from 'expo-router';
import { Eye, EyeOff, LogInIcon, User } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable } from 'react-native';

const getMessage = (e: any) =>
  e?.longMessage ?? e?.message ?? 'Something went wrong. Please try again.';

export default function HomeScreen() {

  const muted = useColor('mutedForeground');

  const { isLoaded, isSignedIn } = useAuth();
  const { signIn } = useSignIn();

  const [ email, setEmail] = useState<string>('');
  const [ password, setPassword ] = useState<string>('');
  const [ showPassword, setShowPassword ] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('')

  if(!isLoaded) return null;
  if(isSignedIn) return <Redirect href="/(tab)/StockRequest"/>

  const handleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      const { error: signInError } = await signIn.password({
        emailAddress: email.trim(),
        password,
      });
      if (signInError) {
        console.log("CLERK SIGN-IN ERROR:", signInError);
        setError(getMessage(signInError));
        return;
      }
      if (signIn.status !== 'complete') {
        setError(`Sign-in needs another step (status: ${signIn.status}).`);
        return;
      }
      const { error: finalizeError } = await signIn.finalize();
      if (finalizeError) setError(getMessage(finalizeError));
      // On success isSignedIn turns true and the redirect above runs.
    } catch (e) {
      setError(getMessage(e));
    } finally {
      setLoading(false);
    }
  };



  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <View
        style={{
          alignItems: 'center',
          marginBottom: 80,
        }}
      >
        <Text
        style={{
          fontSize: 50,
          color: 'white',
          textAlign:'center',
          fontWeight: 200
        }}>{"Welcome To\n"}
        <Text
        style={{
          fontSize: 50,
          color: 'orange',
          fontWeight: 800
        }}>
          Stockflow
        </Text>
        </Text>
      </View>

      <View
      style={{
        gap: 15,
        paddingHorizontal: 20
      }}>
      <Input 
      label='Email' 
      placeholder='Enter your username' 
      icon={User}
      onChangeText={setEmail}
      value={email} />

      <Input
        label='Password'
        placeholder='Toggle visibility'
        secureTextEntry={!showPassword}
        rightComponent={
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            {showPassword ? (
              <EyeOff size={22} color={muted} />
            ) : (
              <Eye size={22} color={muted} />
            )}
          </Pressable>
        }
        onChangeText={setPassword}
        value={password}
      />
      <Text 
      style={
        {
          marginVertical: 10,
          color: 'red'
        }
        }>{error}</Text>
      <Button
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 10,
        }}
        onPress={handleSignIn}
        loading={loading}
      >
        <Text style={{ color: 'black', fontWeight: 800}}>Log in</Text>
        <LogInIcon size={20} color="black" />
      </Button>
      </View>
    </View>
  );
}
