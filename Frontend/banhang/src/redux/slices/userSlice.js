import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    name: '',
    email: '',
    phone: '',
    address: '',
    avatar: '',
    access_token: '',
    id: '',
    isAdmin: false,
    city: '',
    refreshToken: ''
}

export const userSlide = createSlice({
    name: 'user',
    initialState,
    reducers: {
       updateUser: (state, action) => {
    const { name, email, access_token, address, phone, avatar, _id, isAdmin, city, refreshToken } = action.payload

    if (name !== undefined) state.name = name
    if (email !== undefined) state.email = email
    if (address !== undefined) state.address = address
    if (phone !== undefined) state.phone = phone
    if (avatar !== undefined) state.avatar = avatar
    if (_id !== undefined) state.id = _id
    if (access_token !== undefined) state.access_token = access_token
    if (isAdmin !== undefined) state.isAdmin = isAdmin
    if (city !== undefined) state.city = city
    if (refreshToken !== undefined) state.refreshToken = refreshToken
},
        resetUser: (state) => {
            state.name = '';
            state.email = '';
            state.address = '';
            state.phone = '';
            state.avatar = '';
            state.id = '';
            state.access_token = '';
            state.isAdmin = false;
            state.city = '';
            state.refreshToken = ''
        },
    },
})

// Action creators are generated for each case reducer function
export const { updateUser, resetUser } = userSlide.actions

export default userSlide.reducer