import React, { createContext, useEffect, useState } from 'react'
import { getlocalStorage, setlocalStorage } from '../utils/localStorage';

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

  const [userdata, setUserdata] = useState(null);


  useEffect(() => {
    setlocalStorage();
    const { employees, admin } = getlocalStorage();
    setUserdata({ employees, admin })
  }, []);

  useEffect(() => {
    if (userdata) {
      setlocalStorage(userdata);
    }
  }, [userdata]);


  return (
    <div>
      <AuthContext.Provider value={[userdata, setUserdata]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider