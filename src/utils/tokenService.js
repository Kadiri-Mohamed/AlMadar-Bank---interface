const STORAGE_KEY = 'al-madar-jwt'

export const getToken = () => sessionStorage.getItem(STORAGE_KEY)

export const saveToken = (token) => {
  if (token) {
    sessionStorage.setItem(STORAGE_KEY, token)
  } else {
    sessionStorage.removeItem(STORAGE_KEY)
  }
}

export const clearToken = () => sessionStorage.removeItem(STORAGE_KEY)
