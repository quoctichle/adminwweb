export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const res = await $fetch('http://tfostech.com:8080/_api/get/userFilter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwaGFtbWFuaHR1b25ndGZvc0BnbWFpbC5jb20iLCJpYXQiOjE3NTY4NjYzNzEsImV4cCI6MTc1Njk1Mjc3MX0.Yn4yLTs4AcdVsoIcxBQf4ksRyofi3u0pS02vWEjTGlI'
    },
    body: body || {
      page_no: 0,
      page_size: 20,
      value: null,
      bodyFilter: [
        {
          query_by: 'event_id',
          value: 10
        }
      ]
    }
  })
  return res
})
