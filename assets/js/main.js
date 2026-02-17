const getUsers = async () => {
    const response = await axios.get(`http://ums12.runasp.net/api/users`);
    return response.data;
}

const displayUsers = async () => {
    try {
        const result = await getUsers();
        const users = result.users.map((user) => {
            return `
      <tr>
       <td>${user.name}"</td>

       <td><img src="${user.imageUrl}" width='200px'/></td>

       <td>
       <button onclick="deleteUser(${user.id})" class='btn btn-outline-danger'>Delete</button>
       <a href='./details.html?userId=${user.id}' class='btn btn-outline-danger' >Details</a>
       </td>
      </tr>
    `
        }).join(' ');
        document.querySelector(".users .user-data").innerHTML = users;
    } catch(error){
        document.querySelector(".errorclass").classList.remove("d-none");
    }finally{
           document.querySelector(".loader").classList.add('d-none');
    }
}
displayUsers();

const deleteUser = async (id) => {
    const response = await axios.delete(`http://ums12.runasp.net/api/users/${id}`);
    console.log(response);
}

