import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyBvnbD6iBjG-ludHEXAn_XkgGIJTYygjY',
  authDomain: 'lightspeedlabz-ke.firebaseapp.com',
  projectId: 'lightspeedlabz-ke',
  storageBucket: 'lightspeedlabz-ke.firebasestorage.app',
  messagingSenderId: '123848375300',
  appId: '1:123848375300:web:9ea90aaa8af95bf1104951',
  measurementId: 'G-E4G9T6V53S',
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

export const auth = getAuth(app)
