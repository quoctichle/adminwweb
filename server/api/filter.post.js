export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const res = await $fetch('http://tfostech.com:8080/code/filter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwaGFtbWFuaHR1b25ndGZvc0BnbWFpbC5jb20iLCJpYXQiOjE3NTY3MTMxNDcsImV4cCI6MTc1Njc5OTU0N30.Ee6NoKmWzv81b56A1zGgkK_VA8RQYliN0wVoR84XenE'
    },
    body
  })
  return res
})
