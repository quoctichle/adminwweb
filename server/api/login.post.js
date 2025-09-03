export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const res = await $fetch('http://tfostech.com:8080/_api/employee/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body
  })
  return res
})
