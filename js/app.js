let main_image = document.querySelector('.main-image');
let top_layer = document.querySelector('.layer')
let fa_xmark = document.querySelector('.fa-xmark')
let allThumbnailsImages = document.querySelectorAll('.product-images .thumbnail-images .thumbnail img');
let allMainImages = document.querySelectorAll('.product-images .main-image img');
let thumbnailsImageLayer = document.querySelectorAll('.layers-product .thumbnail-images .thumbnail img');
let mainImagesLayer = document.querySelectorAll('.layers-product .main-image img');
let nextImage = document.getElementById('nextIcone');
let previousImage = document.getElementById('previousIcon');
let plus = document.querySelector('.fa-plus');
let counterElement = document.getElementById('counterElement')
let minus = document.querySelector('.fa-minus')
let cartShoping = document.querySelector('.fa-cart-shopping');
let cartBox= document.querySelector('.cart')
let addBtnCart = document.querySelector('.add-to-cart')
let allCartItems = document.querySelector('.allCartItems');
let cartEmpty = document.querySelector('#text')




let currentIndex=0;
let counter=0;


main_image.addEventListener('click' , ()=>{
   top_layer.classList.remove('hidden')
});

fa_xmark.addEventListener('click' , ()=>{
   top_layer.classList.add('hidden')
})

function changeMinGallery(index , mainImages , thumbnailsImages){
 
   currentIndex=index;
   mainImages.forEach( (img)=>{
      img.classList.remove('active')
   })

   thumbnailsImages.forEach( (thumb)=>{
      thumb.classList.remove('active')

   } )

   mainImages[index].classList.add('active')
   thumbnailsImages[index].classList.add('active')
}


allThumbnailsImages.forEach( (thumb , index)=>{
  thumb.addEventListener('click' , ()=>{
   changeMinGallery(index ,allMainImages , allThumbnailsImages )
  })

} )



thumbnailsImageLayer.forEach( (layerThumb , index)=>{
   layerThumb.addEventListener('click' , ()=>{
      changeMinGallery(index , mainImagesLayer , thumbnailsImageLayer )
   })

})



nextImage.addEventListener('click' , ()=>{
   console.log(currentIndex+1)
   if(currentIndex >= mainImagesLayer.length-1){
      changeMinGallery(0 , mainImagesLayer, thumbnailsImageLayer  )
   }else{
      changeMinGallery(currentIndex+1 , mainImagesLayer, thumbnailsImageLayer  )
   }
   
   
})

previousImage.addEventListener('click' , ()=>{
   console.log(currentIndex , currentIndex-1)
   if(currentIndex<=0){
   changeMinGallery(mainImagesLayer.length-1 , mainImagesLayer , thumbnailsImageLayer)
   }else{
      changeMinGallery(currentIndex-1 , mainImagesLayer , thumbnailsImageLayer)
   }
 
})




plus.addEventListener('click' , ()=>{
   counterElement.textContent=counter+=1 
})

minus.addEventListener('click' , ()=>{
   if(counter>0){
      counterElement.textContent=counter-=1;
   } 
})




cartShoping.addEventListener('click', ()=>{
   cartBox.classList.toggle('hide')
}  )


function addItemsToCart(price , image){
   let totalPrice = price*counter
 
   
   let cartItem = document.createElement('div');
   cartItem.setAttribute('quantity', counter)
   
   cartItem.classList.add('box')
   cartItem.innerHTML=`
   <img  src=' ${image}  '>

   <span>$ ${price} x ${counter} = $ ${totalPrice} </span>
   <i class="fa-solid fa-trash-can text-muted deleteIcon"></i>
   `
   allCartItems.appendChild(cartItem)

   updateQuantity()
   if(!cartEmpty.classList.contains('empty')){
      cartEmpty.classList.add('empty')
   }

   deleteCart()
}
 
function deleteCart(){
   let deleteItem = document.querySelectorAll('.deleteIcon');
   for(let i = 0  ; i< deleteItem.length ; i++){
      deleteItem[i].addEventListener('click' , (e)=>{
         let removedItem = e.target.closest('.box');
         removedItem.remove();
         updateQuantity()
         if(allCartItems.children.length ==1 ){
         cartEmpty.classList.remove('empty')
         cartEmpty.classList.add('block')
      }
      })
     
   }
   
  
   
}

addBtnCart.addEventListener('click' , ()=>{
  
   if(counter === 0){
      return ;  // stop
   }else{
let price = document.getElementById('price');
let productPrice = price.textContent.replace('$' , ' ');
let imageCart = document.querySelector('.main-section img.active').getAttribute('src')


addItemsToCart(productPrice , imageCart)
   counter=0
   counterElement.textContent=counter


   }
})


function updateQuantity(){
let allCarts = document.querySelectorAll('.box');
let total =0
let totalQuantity = document.getElementById('total')
for(let i=0 ; i<allCarts.length ; i++){
   total = total+Number(allCarts[i].getAttribute('quantity')) ;  
}
totalQuantity.innerHTML=total; 
}


