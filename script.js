const sliderItems = document.querySelectorAll('.slider-item');

let sliderActive = 0;

if (sliderItems) {
    sliderItems.forEach((slider, index) => {
        if (index === 0) {
            slider.setAttribute("data-show", "show");
        } else {
            slider.setAttribute("data-show", "hidden");
        }
    })

    setInterval(() => {
        sliderItems.forEach((slider, index) => {
            if(sliderActive === index) {
                slider.setAttribute("data-show", "show");
            }  else {
                slider.setAttribute("data-show", "hidden");
            }
        });
        
        if(sliderActive === sliderItems.length - 1 ) {
            sliderActive = 0;
        } else {
            sliderActive++;
        }

    }, 3000)

}