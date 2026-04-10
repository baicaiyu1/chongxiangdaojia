import request from "@/utils/request";

export const getOrderListApi = async (id: number, currentPage: number, pageSize:number) => {
    return await request({
        url: '/order/orderList',
        method: 'GET',
        params: {
            id,
            currentPage: currentPage,
            pageSize: pageSize
        }
    })

}

export const acceptOrderApi = async (id: number) => {
    return await request({
        url: '/order/acceptOrder',
        method: 'POST',
        data: {
            id
        }
    })
}

export const cancelOrderApi = async (id: number) => {
    return await request({
        url: '/order/cancelOrder',
        method: 'POST',
        data: {
            id
        }
    })
}

export const completeOrderApi = async (orderId: number, id: number, order_img: string[]) => {
    return await request({
        url: '/order/completeOrder',
        method: 'POST',
        data: {
            orderId,
            id: id,
            order_img
        }
    })
}
