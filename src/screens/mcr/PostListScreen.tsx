import {
    StyleSheet,
    Text,
    View,
    FlatList,
    ActivityIndicator,
    TextInput,
  } from 'react-native'
  import React, { useEffect, useState } from 'react'

  type Post = {
    id: number;
    title: string;
  };
  
  const PostsListScreen = () => {
    const [posts, setPosts] = useState<Post[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [search, setSearch] = useState('')

    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(search.toLowerCase())
      )

    useEffect(() => {
        fetchPosts()
      }, [])

    const fetchPosts = async () => {
        try{
            setLoading(true);
            setError(null)

            const response = await fetch(
                'https://jsonplaceholder.typicode.com/posts'
              )
            const result = (await response.json()) as Post[]
            setPosts(result)
            console.log(result);
            
        }
        catch{
            setError("Something went wrong")
        }
        finally {
            setLoading(false)
        }
    }
  
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Posts</Text>
  
        {loading && <ActivityIndicator size="large" />}
        {error && <Text>Error: {error}</Text>}

        <TextInput
  placeholder="Search posts..."
  value={search}
  onChangeText={setSearch}
  style={styles.input}
/>
  
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <Text style={styles.item}>{item.title}</Text>
          )}
        />
      </View>
    )
  }
  
  export default PostsListScreen
  
  const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, marginTop: 40 },
    title: { fontSize: 24, marginBottom: 10 },
    input: { borderWidth: 1, marginBottom: 12, padding: 10 },
    item: { fontSize: 16, marginVertical: 5 },
  })
