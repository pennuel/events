
//   const createUser = async (userId:String) => {
//     setLoading(true)
//     setError(null)
//     try {
//       const response = await fetch(`/api/user?userId=${userId}`, {
//         method: "POST",
//       })
//       if (!response.ok) {
//         throw new Error("Failed to create user")
//       }
//       const data = await response.json()
//       setUserEvent(data)
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An unknown error occurred")
//     } finally {
//       setLoading(false)
//     }
//   }
//   const fetchUser = async () => {
//     if (!event) return
//     setLoading(true)
//     console.log("fetching user")
//     setError(null)
//     try {
//       const response = await fetch(`/api/user?userId=${jwtUser?.id}`,
//         {method: "GET",})
        
//       if (!response.ok) {
//         throw new Error("Failed to fetch user data")
//       }
//       const data = await response.json()
//       return data
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An unknown error occurred")
//     } finally {
//       setLoading(false)
//     }
//   }