import request from '@/utils/request'

export const login = async (data: { username: string, password: string }) => {
    const result = await request({
        url: '/login/login',
        method: 'post',
        data
    })
    return result
}
