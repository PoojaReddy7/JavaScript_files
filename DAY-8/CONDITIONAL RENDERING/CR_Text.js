 
 var date = new Date(2021, 10, 25, 15); // 25th Nov 2021, 1 PM
  console.log(date);
      
  let timemsg = document.getElementById("msg");
  let container = document.getElementById("container");
      
      var hours = date.getHours();
      console.log(hours);

      if (hours >= 0 && hours < 12) {
         timemsg.textContent = "Good Morning!";
         document.body.style.color = "blue";
         document.body.style.backgroundImage = `url("https://cdn.pixabay.com/photo/2018/03/31/19/09/tree-3278985_1280.jpg")`;
      }
       else if (hours >= 12 && hours < 16) {
         timemsg.textContent = "Good Afternoon!";
         document.body.style.color = "RED";
         document.body.style.backgroundImage = `url("https://media.istockphoto.com/id/1257022492/photo/woman-reading-a-book-on-e-reader-during-sunset-over-himalayas-everest-region.webp?s=1024x1024&w=is&k=20&c=C249qlTw-IZx0eW8-aenPrYxFfzc5r3Ur_usg10uwOU=")`;
      }
       else if (hours >= 16 && hours < 19) {
         timemsg.textContent = "Good Evening!";
         document.body.style.color = "orange";
         document.body.style.backgroundImage = `url("https://media.istockphoto.com/id/1786171005/photo/forest-house-with-solar-panels-and-wall-battery-for-energy-storage.webp?s=1024x1024&w=is&k=20&c=iI51toEincUgAhIjrQVRfBTQbqix6TaISjxI5OE1Ljo=")`;
      }
       else if (hours >= 19 && hours <= 23) {
         timemsg.textContent = "Good Night!";
         document.body.style.color = "fuchsia";
         document.body.style.backgroundImage = `url("https://cdn.pixabay.com/photo/2017/09/18/15/38/moon-2762111_1280.jpg")`;
      }

      else{
        timemsg.textContent = "Hello!";

      }

