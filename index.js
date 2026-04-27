let titles = [];
let content = [];
async function fetchPost() {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/1`)
    if (!response.ok){
      throw new Error("error")
    }
    const data = await response.json();
    console.log(data);
    const postid = data['id'];
    const postTitle = data['title']
    const postBody = data['body']
    const postUser = data['userId']
    document.getElementById('PostId').innerText = postid
    document.getElementById('Title').innerText = postTitle
    document.getElementById('Body').innerText = postBody
    document.getElementById('UserID').innerText = postUser}
  catch(error) {
    console.error(error);
  }
}