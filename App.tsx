import React from 'react';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';

import { colors } from './src/constants/theme';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { I18nProvider, useI18n } from './src/context/I18nContext';
import { Loading } from './src/components/Loading';

import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { GroupsScreen } from './src/screens/GroupsScreen';
import { ConversationsScreen } from './src/screens/ConversationsScreen';
import { AboutScreen } from './src/screens/AboutScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { GroupChatScreen } from './src/screens/GroupChatScreen';
import { GroupLockedScreen } from './src/screens/GroupLockedScreen';
import { ChatScreen } from './src/screens/ChatScreen';
import { AdminContactScreen } from './src/screens/AdminContactScreen';
import { EditProfileScreen } from './src/screens/EditProfileScreen';

import { AdminDashboardScreen } from './src/screens/admin/AdminDashboardScreen';
import { AdminUsersScreen } from './src/screens/admin/AdminUsersScreen';
import { AdminUserDetailScreen } from './src/screens/admin/AdminUserDetailScreen';
import { AdminGroupsScreen } from './src/screens/admin/AdminGroupsScreen';
import { AdminGroupFormScreen } from './src/screens/admin/AdminGroupFormScreen';
import { AdminMembershipsScreen } from './src/screens/admin/AdminMembershipsScreen';
import { AdminAdminsScreen } from './src/screens/admin/AdminAdminsScreen';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 30,
    },
  },
});

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const paperTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.navy,
    background: colors.bg,
    surface: colors.card,
  },
};

function MainTabs() {
  const { t } = useI18n();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: colors.border,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: t('home'),
          tabBarLabel: t('home'),
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: focused ? 22 : 18 }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="GroupsTab"
        component={GroupsScreen}
        options={{
          title: t('groups'),
          tabBarLabel: t('groups'),
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: focused ? 22 : 18 }}>📁</Text>
          ),
        }}
      />
      <Tab.Screen
        name="MessagesTab"
        component={ConversationsScreen}
        options={{
          title: t('messages'),
          tabBarLabel: t('messages'),
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: focused ? 22 : 18 }}>💬</Text>
          ),
        }}
      />
      <Tab.Screen
        name="AboutTab"
        component={AboutScreen}
        options={{
          title: t('about'),
          tabBarLabel: t('about'),
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: focused ? 22 : 18 }}>ℹ️</Text>
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: t('profile'),
          tabBarLabel: t('profile'),
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: focused ? 22 : 18 }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function NavigationRoot() {
  const { user, loading } = useAuth();
  const { t } = useI18n();

  if (loading) {
    return <Loading />;
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      {!user ? (
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ title: t('register') }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Main"
            component={MainTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="GroupChat"
            component={GroupChatScreen}
            options={{ title: t('groups') }}
          />
          <Stack.Screen
            name="GroupLocked"
            component={GroupLockedScreen}
            options={{ title: t('lockedTitle') }}
          />
          <Stack.Screen
            name="Chat"
            component={ChatScreen}
            options={{ title: t('messages') }}
          />
          <Stack.Screen
            name="AdminContact"
            component={AdminContactScreen}
            options={{ title: t('contactAdminShort') }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{ title: t('editProfile') }}
          />

          {/* Admin screens */}
          <Stack.Screen
            name="Admin"
            component={AdminDashboardScreen}
            options={{ title: t('admin') }}
          />
          <Stack.Screen
            name="AdminUsers"
            component={AdminUsersScreen}
            options={{ title: t('users') }}
          />
          <Stack.Screen
            name="AdminUserDetail"
            component={AdminUserDetailScreen}
            options={{ title: t('users') }}
          />
          <Stack.Screen
            name="AdminGroups"
            component={AdminGroupsScreen}
            options={{ title: t('groups') }}
          />
          <Stack.Screen
            name="AdminGroupForm"
            component={AdminGroupFormScreen}
            options={{ title: t('createGroup') }}
          />
          <Stack.Screen
            name="AdminMemberships"
            component={AdminMembershipsScreen}
            options={{ title: t('memberships') }}
          />
          <Stack.Screen
            name="AdminAdmins"
            component={AdminAdminsScreen}
            options={{ title: t('admins') }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={paperTheme}>
        <QueryClientProvider client={queryClient}>
          <I18nProvider>
            <AuthProvider>
              <NavigationContainer>
                <StatusBar style="light" />
                <NavigationRoot />
              </NavigationContainer>
            </AuthProvider>
          </I18nProvider>
        </QueryClientProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
