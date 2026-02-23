let cart = [];

async function loadProducts() {
    const { data } = await supabase.from("products").select("*");
    const container = document.getElementById("products");
    if(!container || !data) return;

    container.innerHTML = data.map(p => `
        <div class="bg-white p-3 rounded shadow">
            <img src="${p.image}" class="w-full h-40 object-cover rounded">
            <h3 class="font-semibold mt-2">${p.name}</h3>
            <p class="text-blue-600 font-bold">Rp ${p.price}</p>
            <button onclick="addToCart('${p.id}')" 
            class="mt-2 w-full bg-blue-600 text-white p-2 rounded">
                Tambah
            </button>
        </div>
    `).join("");
}

document.addEventListener("DOMContentLoaded", loadProducts);

function addToCart(id){
    cart.push(id);
    alert("Ditambahkan ke keranjang");
}

async function checkout(){
    const { data } = await supabase.auth.getUser();
    if(!data.user) return alert("Login dulu");

    const { data: order } = await supabase
        .from("orders")
        .insert({
            user_id: data.user.id,
            total: cart.length,
            status: "pending"
        })
        .select()
        .single();

    for(const productId of cart){
        await supabase.from("order_items").insert({
            order_id: order.id,
            product_id: productId,
            quantity: 1,
            price: 0
        });
    }

    cart = [];
    alert("Pesanan berhasil dibuat");
}

async function login(email, password){
    await supabase.auth.signInWithPassword({ email, password });
    location.href = "index.html";
}

async function logout(){
    await supabase.auth.signOut();
    location.href = "login.html";
}