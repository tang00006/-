window.onload = function() {
	//变量声明，多个变量逗号隔开
	var wrap = document.getElementById('wrap'),
		pic = document.getElementById('pic'),
		list = document.getElementById('banner-dots').getElementsByTagName('span'),
		prev = document.getElementById('prev'),
		next = document.getElementById('next'),
		index = 0,
		interval =3000,
		timer = null;

	//定义切换图片的函数
	function change(curIndex) {
		pic.style.marginTop = -382 * curIndex + 'px'; //改变ul margin-top值
		for (var n = 0; n < list.length; n++) {
			list[n].className = '';
		}
		list[curIndex].className = 'active';
		index = curIndex;
	}

	//定义播放下一张图片的函数
	function play() {
		index++;
		if (index == list.length) {
			index = 0;
		}
		change(index);
	}
	
	 //停止播放
	function stop() {
		clearInterval(timer);
	}

	//第一种方法：自动播放
	function autoplay() {
		timer = setInterval(play, interval);
	}
	autoplay();//调用自动播放函数


	// 第二种方法：单击左右箭头切换图片
	next.onclick = play;
	prev.onclick = function() {
		if (index == 0) {
			index = list.length;
		}
		index--;
		change(index);
	}

	
	wrap.onmouseover = stop;
	wrap.onmouseout = autoplay;

	//第三种方法：放在小圆点上，切换到相应的图片
	for (var i = 0; i < list.length; i++) {
		list[i].id = i;
		list[i].onmouseover = function() {
			change(this.id); 
		}
	}
$(function() {
	var $tabs = $(".js-path-tab li");
	$tabs.click(function() {
		var index = $(this).attr("data-id");
		$(this).addClass('curr').siblings().removeClass('curr');
		$(".js-path-content").hide().eq(index).show();
	});
})
$(function() {

	var page = 1; //初始化当前版面数为1
	var i = 6;    //每版放4个图片	
	var $flashsale_wrap = $("div.flashsale-wrap");   //找到图片内容展示区域的外围div
	var $flashsale_list = $flashsale_wrap.find("div.flashsale-list");	//找到图片内容展示区域
	var $width = $flashsale_wrap.width();         //获取版面的宽度，带单位
	var len = $flashsale_list.find("li").length;  //总的图片数
	var page_count = Math.ceil(len / i);          //总的版面数，往上取整
	$("a.swiper-flashsale-next").click(function() {	
		if(!$flashsale_list.is(":animated")) {
			if(page == page_count) {   //已经到最后一个版面了，如果再往后，则跳转到第一个版面
				$flashsale_list.animate({
					left: "0px"
				}, "slow");
				page = 1;
			} else {
				$flashsale_list.animate({   //改变left值，图片往左滚动，达到每次换一个版面
					left: "-=" + $width
				}, "slow");
				page++;
			}

		}

	});

	$("a.swiper-flashsale-prev").click(function() {			
		if(!$flashsale_list.is(":animated")) {
			if(page == 1) {  //已经到第一个版面了，如果再往前，则跳转到最后一个版面
				$flashsale_list.animate({
					left: "-=" + $width * (page_count - 1)
				}, "slow");
				page = page_count;				
			} else {
				$flashsale_list.animate({ //改变left值，图片往右滚动，达到每次换一个版面
					left: "+=" + $width
				}, "slow");
				page--;
			}

		}

	});

})

}



