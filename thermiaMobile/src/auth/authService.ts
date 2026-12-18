import * as SecureStore from 'expo-secure-store'

export async function loadToken () {
    return await SecureStore.getItemAsync('token')
}

export async function storeToken (token: string) {
    await SecureStore.setItemAsync('token', token)
}

export async function removeToken () {
    SecureStore.deleteItemAsync('token')
}

export async function exchangeQr (qrData: string) {
    return null
}

export async function validateToken (token: string) {
    return token === token
}