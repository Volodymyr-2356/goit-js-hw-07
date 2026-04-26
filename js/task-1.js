const category = document.querySelectorAll('#categories .item');
console.log(`Number of categories: ${category.length}`);

// const title = document.querySelectorAll('#categories .item h2');

// title.forEach(item => {
//     console.log(item.textContent);

// })

category.forEach(item => {
    const title = item.querySelector('h2').textContent;
    const elementCount = item.querySelectorAll('li').length;
    console.log(`Category : ${title}`);
    console.log(`Elements : ${elementCount}`);


})




