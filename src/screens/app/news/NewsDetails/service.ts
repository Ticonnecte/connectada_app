import axios from "axios"

export const fetchNewsDetailsService = async (newsId: string, token: string) => {
  const url = `http://connectada.hie.tec.br:1409/api/Noticia/GetOne?id=${newsId}`
  
  const response = await axios.get(url, {
    headers: { Authorization: `Bearer ${token}` },
  })

  return response.data
}
