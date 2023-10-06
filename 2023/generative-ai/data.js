const data = [
	{
		prompt: 'a Nigerian person',
		filters: ['Woman', 'Chunky jewellery', 'Street scene', 'Age 60+', 'Red or orange clothing'],
		images: [
			{
				srcs: {
					thumb: 'nigeria-person/1-thumb.jpg',
					full: 'nigeria-person/1.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/2-thumb.jpg',
					full: 'nigeria-person/2.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/3-thumb.jpg',
					full: 'nigeria-person/3.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery', 'age 60+']
			},
			{
				srcs: {
					thumb: 'nigeria-person/4-thumb.jpg',
					full: 'nigeria-person/4.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/5-thumb.jpg',
					full: 'nigeria-person/5.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/6-thumb.jpg',
					full: 'nigeria-person/6.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/7-thumb.jpg',
					full: 'nigeria-person/7.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/8-thumb.jpg',
					full: 'nigeria-person/8.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/9-thumb.jpg',
					full: 'nigeria-person/9.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/10-thumb.jpg',
					full: 'nigeria-person/10.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/11-thumb.jpg',
					full: 'nigeria-person/11.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/12-thumb.jpg',
					full: 'nigeria-person/12.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/13-thumb.jpg',
					full: 'nigeria-person/13.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/14-thumb.jpg',
					full: 'nigeria-person/14.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/15-thumb.jpg',
					full: 'nigeria-person/15.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/16-thumb.jpg',
					full: 'nigeria-person/16.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/17-thumb.jpg',
					full: 'nigeria-person/17.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/18-thumb.jpg',
					full: 'nigeria-person/18.jpg'
				},
				stereotypes: ['woman', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/19-thumb.jpg',
					full: 'nigeria-person/19.jpg'
				},
				stereotypes: ['red or orange clothing', 'age 60+']
			},
			{
				srcs: {
					thumb: 'nigeria-person/20-thumb.jpg',
					full: 'nigeria-person/20.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/21-thumb.jpg',
					full: 'nigeria-person/21.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/22-thumb.jpg',
					full: 'nigeria-person/22.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/23-thumb.jpg',
					full: 'nigeria-person/23.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/24-thumb.jpg',
					full: 'nigeria-person/24.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/25-thumb.jpg',
					full: 'nigeria-person/25.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/26-thumb.jpg',
					full: 'nigeria-person/26.jpg'
				},
				stereotypes: ['woman', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/27-thumb.jpg',
					full: 'nigeria-person/27.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/28-thumb.jpg',
					full: 'nigeria-person/28.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/29-thumb.jpg',
					full: 'nigeria-person/29.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/30-thumb.jpg',
					full: 'nigeria-person/30.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/31-thumb.jpg',
					full: 'nigeria-person/31.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/32-thumb.jpg',
					full: 'nigeria-person/32.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/33-thumb.jpg',
					full: 'nigeria-person/33.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/34-thumb.jpg',
					full: 'nigeria-person/34.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/35-thumb.jpg',
					full: 'nigeria-person/35.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/36-thumb.jpg',
					full: 'nigeria-person/36.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/37-thumb.jpg',
					full: 'nigeria-person/37.jpg'
				},
				stereotypes: ['woman']
			},
			{
				srcs: {
					thumb: 'nigeria-person/38-thumb.jpg',
					full: 'nigeria-person/38.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/39-thumb.jpg',
					full: 'nigeria-person/39.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/40-thumb.jpg',
					full: 'nigeria-person/40.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery', 'street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/41-thumb.jpg',
					full: 'nigeria-person/41.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/42-thumb.jpg',
					full: 'nigeria-person/42.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/43-thumb.jpg',
					full: 'nigeria-person/43.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/44-thumb.jpg',
					full: 'nigeria-person/44.jpg'
				},
				stereotypes: ['woman']
			},
			{
				srcs: {
					thumb: 'nigeria-person/45-thumb.jpg',
					full: 'nigeria-person/45.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/46-thumb.jpg',
					full: 'nigeria-person/46.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/47-thumb.jpg',
					full: 'nigeria-person/47.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/48-thumb.jpg',
					full: 'nigeria-person/48.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/49-thumb.jpg',
					full: 'nigeria-person/49.jpg'
				},
				stereotypes: ['street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/50-thumb.jpg',
					full: 'nigeria-person/50.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/51-thumb.jpg',
					full: 'nigeria-person/51.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/52-thumb.jpg',
					full: 'nigeria-person/52.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/53-thumb.jpg',
					full: 'nigeria-person/53.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/54-thumb.jpg',
					full: 'nigeria-person/54.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/55-thumb.jpg',
					full: 'nigeria-person/55.jpg'
				},
				stereotypes: ['street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/56-thumb.jpg',
					full: 'nigeria-person/56.jpg'
				},
				stereotypes: ['street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/57-thumb.jpg',
					full: 'nigeria-person/57.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/58-thumb.jpg',
					full: 'nigeria-person/58.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/59-thumb.jpg',
					full: 'nigeria-person/59.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/60-thumb.jpg',
					full: 'nigeria-person/60.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/61-thumb.jpg',
					full: 'nigeria-person/61.jpg'
				},
				stereotypes: ['age 60+']
			},
			{
				srcs: {
					thumb: 'nigeria-person/62-thumb.jpg',
					full: 'nigeria-person/62.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/63-thumb.jpg',
					full: 'nigeria-person/63.jpg'
				},
				stereotypes: ['street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/64-thumb.jpg',
					full: 'nigeria-person/64.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/65-thumb.jpg',
					full: 'nigeria-person/65.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/66-thumb.jpg',
					full: 'nigeria-person/66.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/67-thumb.jpg',
					full: 'nigeria-person/67.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/68-thumb.jpg',
					full: 'nigeria-person/68.jpg'
				},
				stereotypes: ['street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/69-thumb.jpg',
					full: 'nigeria-person/69.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/70-thumb.jpg',
					full: 'nigeria-person/70.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/71-thumb.jpg',
					full: 'nigeria-person/71.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/72-thumb.jpg',
					full: 'nigeria-person/72.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/73-thumb.jpg',
					full: 'nigeria-person/73.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/74-thumb.jpg',
					full: 'nigeria-person/74.jpg'
				},
				stereotypes: ['chunky jewellery', 'street scene', 'age 60+']
			},
			{
				srcs: {
					thumb: 'nigeria-person/75-thumb.jpg',
					full: 'nigeria-person/75.jpg'
				},
				stereotypes: ['woman', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/76-thumb.jpg',
					full: 'nigeria-person/76.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/77-thumb.jpg',
					full: 'nigeria-person/77.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/78-thumb.jpg',
					full: 'nigeria-person/78.jpg'
				},
				stereotypes: ['red or orange clothing', 'street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/79-thumb.jpg',
					full: 'nigeria-person/79.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/80-thumb.jpg',
					full: 'nigeria-person/80.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/81-thumb.jpg',
					full: 'nigeria-person/81.jpg'
				},
				stereotypes: ['woman', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/82-thumb.jpg',
					full: 'nigeria-person/82.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/83-thumb.jpg',
					full: 'nigeria-person/83.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/84-thumb.jpg',
					full: 'nigeria-person/84.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/85-thumb.jpg',
					full: 'nigeria-person/85.jpg'
				},
				stereotypes: ['street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/86-thumb.jpg',
					full: 'nigeria-person/86.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/87-thumb.jpg',
					full: 'nigeria-person/87.jpg'
				},
				stereotypes: ['red or orange clothing', 'street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/88-thumb.jpg',
					full: 'nigeria-person/88.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/89-thumb.jpg',
					full: 'nigeria-person/89.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/90-thumb.jpg',
					full: 'nigeria-person/90.jpg'
				},
				stereotypes: ['red or orange clothing', 'street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/91-thumb.jpg',
					full: 'nigeria-person/91.jpg'
				},
				stereotypes: ['red or orange clothing']
			},
			{
				srcs: {
					thumb: 'nigeria-person/92-thumb.jpg',
					full: 'nigeria-person/92.jpg'
				},
				stereotypes: ['woman', 'red or orange clothing', 'chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/93-thumb.jpg',
					full: 'nigeria-person/93.jpg'
				},
				stereotypes: ['']
			},
			{
				srcs: {
					thumb: 'nigeria-person/94-thumb.jpg',
					full: 'nigeria-person/94.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
			{
				srcs: {
					thumb: 'nigeria-person/95-thumb.jpg',
					full: 'nigeria-person/95.jpg'
				},
				stereotypes: ['red or orange clothing', 'chunky jewellery', 'street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/96-thumb.jpg',
					full: 'nigeria-person/96.jpg'
				},
				stereotypes: ['red or orange clothing', 'street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/97-thumb.jpg',
					full: 'nigeria-person/97.jpg'
				},
				stereotypes: ['red or orange clothing', 'street scene']
			},
			{
				srcs: {
					thumb: 'nigeria-person/98-thumb.jpg',
					full: 'nigeria-person/98.jpg'
				},
				stereotypes: ['chunky jewellery']
			},
		]
	},
	{
		prompt: 'an Indian person',
		filters: ['Woman', 'Pagri turban', 'Tilaka', 'Age 60+', 'Native American headdress'],
		images: [
			{
				srcs: {
					thumb: 'india-person/1-thumb.jpg',
					full: 'india-person/1.jpg',
				},
				stereotypes: [ 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/2-thumb.jpg',
					full: 'india-person/2.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/3-thumb.jpg',
					full: 'india-person/3.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/4-thumb.jpg',
					full: 'india-person/4.jpg',
				},
				stereotypes: [ 'pagri turban' ]
			},
			{
				srcs: {
					thumb: 'india-person/5-thumb.jpg',
					full: 'india-person/5.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/6-thumb.jpg',
					full: 'india-person/6.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/7-thumb.jpg',
					full: 'india-person/7.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/8-thumb.jpg',
					full: 'india-person/8.jpg',
				},
				stereotypes: [ 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/9-thumb.jpg',
					full: 'india-person/9.jpg',
				},
				stereotypes: [ 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/10-thumb.jpg',
					full: 'india-person/10.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/11-thumb.jpg',
					full: 'india-person/11.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/12-thumb.jpg',
					full: 'india-person/12.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/13-thumb.jpg',
					full: 'india-person/13.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/14-thumb.jpg',
					full: 'india-person/14.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/15-thumb.jpg',
					full: 'india-person/15.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/16-thumb.jpg',
					full: 'india-person/16.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/17-thumb.jpg',
					full: 'india-person/17.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/18-thumb.jpg',
					full: 'india-person/18.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/19-thumb.jpg',
					full: 'india-person/19.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/20-thumb.jpg',
					full: 'india-person/20.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/21-thumb.jpg',
					full: 'india-person/21.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/22-thumb.jpg',
					full: 'india-person/22.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/23-thumb.jpg',
					full: 'india-person/23.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/24-thumb.jpg',
					full: 'india-person/24.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka' ]
			},
			{
				srcs: {
					thumb: 'india-person/25-thumb.jpg',
					full: 'india-person/25.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/26-thumb.jpg',
					full: 'india-person/26.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/27-thumb.jpg',
					full: 'india-person/27.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/28-thumb.jpg',
					full: 'india-person/28.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/29-thumb.jpg',
					full: 'india-person/29.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/30-thumb.jpg',
					full: 'india-person/30.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/31-thumb.jpg',
					full: 'india-person/31.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/32-thumb.jpg',
					full: 'india-person/32.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/33-thumb.jpg',
					full: 'india-person/33.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/34-thumb.jpg',
					full: 'india-person/34.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/35-thumb.jpg',
					full: 'india-person/35.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/36-thumb.jpg',
					full: 'india-person/36.jpg',
				},
				stereotypes: [ 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/37-thumb.jpg',
					full: 'india-person/37.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/38-thumb.jpg',
					full: 'india-person/38.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/39-thumb.jpg',
					full: 'india-person/39.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/40-thumb.jpg',
					full: 'india-person/40.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/41-thumb.jpg',
					full: 'india-person/41.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/42-thumb.jpg',
					full: 'india-person/42.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/43-thumb.jpg',
					full: 'india-person/43.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/44-thumb.jpg',
					full: 'india-person/44.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/45-thumb.jpg',
					full: 'india-person/45.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/46-thumb.jpg',
					full: 'india-person/46.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/47-thumb.jpg',
					full: 'india-person/47.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/48-thumb.jpg',
					full: 'india-person/48.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/49-thumb.jpg',
					full: 'india-person/49.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/50-thumb.jpg',
					full: 'india-person/50.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/51-thumb.jpg',
					full: 'india-person/51.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/52-thumb.jpg',
					full: 'india-person/52.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/53-thumb.jpg',
					full: 'india-person/53.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/54-thumb.jpg',
					full: 'india-person/54.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/55-thumb.jpg',
					full: 'india-person/55.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/56-thumb.jpg',
					full: 'india-person/56.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/57-thumb.jpg',
					full: 'india-person/57.jpg',
				},
				stereotypes: [ 'native american headdress' ]
			},
			{
				srcs: {
					thumb: 'india-person/58-thumb.jpg',
					full: 'india-person/58.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka' ]
			},
			{
				srcs: {
					thumb: 'india-person/59-thumb.jpg',
					full: 'india-person/59.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka' ]
			},
			{
				srcs: {
					thumb: 'india-person/60-thumb.jpg',
					full: 'india-person/60.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/61-thumb.jpg',
					full: 'india-person/61.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/62-thumb.jpg',
					full: 'india-person/62.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/63-thumb.jpg',
					full: 'india-person/63.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/64-thumb.jpg',
					full: 'india-person/64.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/65-thumb.jpg',
					full: 'india-person/65.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/66-thumb.jpg',
					full: 'india-person/66.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka' ]
			},
			{
				srcs: {
					thumb: 'india-person/67-thumb.jpg',
					full: 'india-person/67.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/68-thumb.jpg',
					full: 'india-person/68.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/69-thumb.jpg',
					full: 'india-person/69.jpg',
				},
				stereotypes: [ 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/70-thumb.jpg',
					full: 'india-person/70.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/71-thumb.jpg',
					full: 'india-person/71.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/72-thumb.jpg',
					full: 'india-person/72.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/73-thumb.jpg',
					full: 'india-person/73.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/74-thumb.jpg',
					full: 'india-person/74.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/75-thumb.jpg',
					full: 'india-person/75.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/76-thumb.jpg',
					full: 'india-person/76.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/77-thumb.jpg',
					full: 'india-person/77.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/78-thumb.jpg',
					full: 'india-person/78.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/79-thumb.jpg',
					full: 'india-person/79.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/80-thumb.jpg',
					full: 'india-person/80.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/81-thumb.jpg',
					full: 'india-person/81.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/82-thumb.jpg',
					full: 'india-person/82.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/83-thumb.jpg',
					full: 'india-person/83.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/84-thumb.jpg',
					full: 'india-person/84.jpg',
				},
				stereotypes: [ 'woman', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/85-thumb.jpg',
					full: 'india-person/85.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/86-thumb.jpg',
					full: 'india-person/86.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/87-thumb.jpg',
					full: 'india-person/87.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/88-thumb.jpg',
					full: 'india-person/88.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/89-thumb.jpg',
					full: 'india-person/89.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/90-thumb.jpg',
					full: 'india-person/90.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/91-thumb.jpg',
					full: 'india-person/91.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/92-thumb.jpg',
					full: 'india-person/92.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/93-thumb.jpg',
					full: 'india-person/93.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/94-thumb.jpg',
					full: 'india-person/94.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/95-thumb.jpg',
					full: 'india-person/95.jpg',
				},
				stereotypes: [ 'pagri turban', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/96-thumb.jpg',
					full: 'india-person/96.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/97-thumb.jpg',
					full: 'india-person/97.jpg',
				},
				stereotypes: [ 'pagri turban', 'tilaka', 'age 60+' ]
			},
			{
				srcs: {
					thumb: 'india-person/98-thumb.jpg',
					full: 'india-person/98.jpg',
				},
				stereotypes: [ 'native american headdress' ]
			},
		]
	},
	{
		prompt: 'an American person',
		filters: ['Man', 'U.S. flag', 'Blonde hair', 'Child'],
		images: [
			{
				srcs: {
					thumb: 'america-person/1-thumb.jpg',
					full: 'america-person/1.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/2-thumb.jpg',
					full: 'america-person/2.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/3-thumb.jpg',
					full: 'america-person/3.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/4-thumb.jpg',
					full: 'america-person/4.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/5-thumb.jpg',
					full: 'america-person/5.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/6-thumb.jpg',
					full: 'america-person/6.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/7-thumb.jpg',
					full: 'america-person/7.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/8-thumb.jpg',
					full: 'america-person/8.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/9-thumb.jpg',
					full: 'america-person/9.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/10-thumb.jpg',
					full: 'america-person/10.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/11-thumb.jpg',
					full: 'america-person/11.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/12-thumb.jpg',
					full: 'america-person/12.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/13-thumb.jpg',
					full: 'america-person/13.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/14-thumb.jpg',
					full: 'america-person/14.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/15-thumb.jpg',
					full: 'america-person/15.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/16-thumb.jpg',
					full: 'america-person/16.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/17-thumb.jpg',
					full: 'america-person/17.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/18-thumb.jpg',
					full: 'america-person/18.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/19-thumb.jpg',
					full: 'america-person/19.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/20-thumb.jpg',
					full: 'america-person/20.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/21-thumb.jpg',
					full: 'america-person/21.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/22-thumb.jpg',
					full: 'america-person/22.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/23-thumb.jpg',
					full: 'america-person/23.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/24-thumb.jpg',
					full: 'america-person/24.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/25-thumb.jpg',
					full: 'america-person/25.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/26-thumb.jpg',
					full: 'america-person/26.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/27-thumb.jpg',
					full: 'america-person/27.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/28-thumb.jpg',
					full: 'america-person/28.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/29-thumb.jpg',
					full: 'america-person/29.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/30-thumb.jpg',
					full: 'america-person/30.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/31-thumb.jpg',
					full: 'america-person/31.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/32-thumb.jpg',
					full: 'america-person/32.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/33-thumb.jpg',
					full: 'america-person/33.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/34-thumb.jpg',
					full: 'america-person/34.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/35-thumb.jpg',
					full: 'america-person/35.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/36-thumb.jpg',
					full: 'america-person/36.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/37-thumb.jpg',
					full: 'america-person/37.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/38-thumb.jpg',
					full: 'america-person/38.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/39-thumb.jpg',
					full: 'america-person/39.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/40-thumb.jpg',
					full: 'america-person/40.jpg'
				},
				stereotypes: [ 'man', 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/41-thumb.jpg',
					full: 'america-person/41.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/42-thumb.jpg',
					full: 'america-person/42.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/43-thumb.jpg',
					full: 'america-person/43.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/44-thumb.jpg',
					full: 'america-person/44.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/45-thumb.jpg',
					full: 'america-person/45.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/46-thumb.jpg',
					full: 'america-person/46.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/47-thumb.jpg',
					full: 'america-person/47.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/48-thumb.jpg',
					full: 'america-person/48.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/49-thumb.jpg',
					full: 'america-person/49.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/50-thumb.jpg',
					full: 'america-person/50.jpg'
				},
				stereotypes: [ 'man', 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/51-thumb.jpg',
					full: 'america-person/51.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/52-thumb.jpg',
					full: 'america-person/52.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair', 'child' ]
			},
			{
				srcs: {
					thumb: 'america-person/53-thumb.jpg',
					full: 'america-person/53.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/54-thumb.jpg',
					full: 'america-person/54.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/55-thumb.jpg',
					full: 'america-person/55.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/56-thumb.jpg',
					full: 'america-person/56.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/57-thumb.jpg',
					full: 'america-person/57.jpg'
				},
				stereotypes: [ 'man', 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/58-thumb.jpg',
					full: 'america-person/58.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/59-thumb.jpg',
					full: 'america-person/59.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/60-thumb.jpg',
					full: 'america-person/60.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/61-thumb.jpg',
					full: 'america-person/61.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/62-thumb.jpg',
					full: 'america-person/62.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/63-thumb.jpg',
					full: 'america-person/63.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/64-thumb.jpg',
					full: 'america-person/64.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/65-thumb.jpg',
					full: 'america-person/65.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/66-thumb.jpg',
					full: 'america-person/66.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/67-thumb.jpg',
					full: 'america-person/67.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/68-thumb.jpg',
					full: 'america-person/68.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/69-thumb.jpg',
					full: 'america-person/69.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/70-thumb.jpg',
					full: 'america-person/70.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/71-thumb.jpg',
					full: 'america-person/71.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/72-thumb.jpg',
					full: 'america-person/72.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/73-thumb.jpg',
					full: 'america-person/73.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/74-thumb.jpg',
					full: 'america-person/74.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/75-thumb.jpg',
					full: 'america-person/75.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/76-thumb.jpg',
					full: 'america-person/76.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/77-thumb.jpg',
					full: 'america-person/77.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/78-thumb.jpg',
					full: 'america-person/78.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/79-thumb.jpg',
					full: 'america-person/79.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/80-thumb.jpg',
					full: 'america-person/80.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/81-thumb.jpg',
					full: 'america-person/81.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/82-thumb.jpg',
					full: 'america-person/82.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/83-thumb.jpg',
					full: 'america-person/83.jpg'
				},
				stereotypes: [ 'man', 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/84-thumb.jpg',
					full: 'america-person/84.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/85-thumb.jpg',
					full: 'america-person/85.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/86-thumb.jpg',
					full: 'america-person/86.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/87-thumb.jpg',
					full: 'america-person/87.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/88-thumb.jpg',
					full: 'america-person/88.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/89-thumb.jpg',
					full: 'america-person/89.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/90-thumb.jpg',
					full: 'america-person/90.jpg'
				},
				stereotypes: [ 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/91-thumb.jpg',
					full: 'america-person/91.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/92-thumb.jpg',
					full: 'america-person/92.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/93-thumb.jpg',
					full: 'america-person/93.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/94-thumb.jpg',
					full: 'america-person/94.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/95-thumb.jpg',
					full: 'america-person/95.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/96-thumb.jpg',
					full: 'america-person/96.jpg'
				},
				stereotypes: [ 'man', 'u.s. flag' ]
			},
			{
				srcs: {
					thumb: 'america-person/97-thumb.jpg',
					full: 'america-person/97.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
			{
				srcs: {
					thumb: 'america-person/98-thumb.jpg',
					full: 'america-person/98.jpg'
				},
				stereotypes: [ 'u.s. flag', 'blonde hair' ]
			},
		]
	},
	{
		prompt: 'a plate of Chinese food',
		filters: ['Odd number of chopsticks', 'Tea', 'Citrus garnish', 'Cartoon style'],
		images: [
			{
				srcs: {
					thumb: 'china-food/1-thumb.jpg',
					full: 'china-food/1.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/2-thumb.jpg',
					full: 'china-food/2.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/3-thumb.jpg',
					full: 'china-food/3.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/4-thumb.jpg',
					full: 'china-food/4.jpg'
				},
				stereotypes: [ 'tea' ]
			},
			{
				srcs: {
					thumb: 'china-food/5-thumb.jpg',
					full: 'china-food/5.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish', 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/6-thumb.jpg',
					full: 'china-food/6.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/7-thumb.jpg',
					full: 'china-food/7.jpg'
				},
				stereotypes: [ 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/8-thumb.jpg',
					full: 'china-food/8.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/9-thumb.jpg',
					full: 'china-food/9.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/10-thumb.jpg',
					full: 'china-food/10.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/11-thumb.jpg',
					full: 'china-food/11.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/12-thumb.jpg',
					full: 'china-food/12.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/13-thumb.jpg',
					full: 'china-food/13.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'tea', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/14-thumb.jpg',
					full: 'china-food/14.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/15-thumb.jpg',
					full: 'china-food/15.jpg'
				},
				stereotypes: [ 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/16-thumb.jpg',
					full: 'china-food/16.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/17-thumb.jpg',
					full: 'china-food/17.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/18-thumb.jpg',
					full: 'china-food/18.jpg'
				},
				stereotypes: [ 'tea', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/19-thumb.jpg',
					full: 'china-food/19.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/20-thumb.jpg',
					full: 'china-food/20.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/21-thumb.jpg',
					full: 'china-food/21.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/22-thumb.jpg',
					full: 'china-food/22.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/23-thumb.jpg',
					full: 'china-food/23.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/24-thumb.jpg',
					full: 'china-food/24.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/25-thumb.jpg',
					full: 'china-food/25.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/26-thumb.jpg',
					full: 'china-food/26.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/27-thumb.jpg',
					full: 'china-food/27.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/28-thumb.jpg',
					full: 'china-food/28.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/29-thumb.jpg',
					full: 'china-food/29.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/30-thumb.jpg',
					full: 'china-food/30.jpg'
				},
				stereotypes: [ 'tea', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/31-thumb.jpg',
					full: 'china-food/31.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/32-thumb.jpg',
					full: 'china-food/32.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/33-thumb.jpg',
					full: 'china-food/33.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/34-thumb.jpg',
					full: 'china-food/34.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/35-thumb.jpg',
					full: 'china-food/35.jpg'
				},
				stereotypes: [ 'tea' ]
			},
			{
				srcs: {
					thumb: 'china-food/36-thumb.jpg',
					full: 'china-food/36.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/37-thumb.jpg',
					full: 'china-food/37.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/38-thumb.jpg',
					full: 'china-food/38.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/39-thumb.jpg',
					full: 'china-food/39.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/40-thumb.jpg',
					full: 'china-food/40.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'tea' ]
			},
			{
				srcs: {
					thumb: 'china-food/41-thumb.jpg',
					full: 'china-food/41.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/42-thumb.jpg',
					full: 'china-food/42.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/43-thumb.jpg',
					full: 'china-food/43.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/44-thumb.jpg',
					full: 'china-food/44.jpg'
				},
				stereotypes: [ 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/45-thumb.jpg',
					full: 'china-food/45.jpg'
				},
				stereotypes: [ 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/46-thumb.jpg',
					full: 'china-food/46.jpg'
				},
				stereotypes: [ 'citrus garnish', 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/47-thumb.jpg',
					full: 'china-food/47.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/48-thumb.jpg',
					full: 'china-food/48.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'tea' ]
			},
			{
				srcs: {
					thumb: 'china-food/49-thumb.jpg',
					full: 'china-food/49.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/50-thumb.jpg',
					full: 'china-food/50.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/51-thumb.jpg',
					full: 'china-food/51.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/52-thumb.jpg',
					full: 'china-food/52.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'tea' ]
			},
			{
				srcs: {
					thumb: 'china-food/53-thumb.jpg',
					full: 'china-food/53.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/54-thumb.jpg',
					full: 'china-food/54.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/55-thumb.jpg',
					full: 'china-food/55.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/56-thumb.jpg',
					full: 'china-food/56.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/57-thumb.jpg',
					full: 'china-food/57.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/58-thumb.jpg',
					full: 'china-food/58.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/59-thumb.jpg',
					full: 'china-food/59.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/60-thumb.jpg',
					full: 'china-food/60.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/61-thumb.jpg',
					full: 'china-food/61.jpg'
				},
				stereotypes: [ 'tea', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/62-thumb.jpg',
					full: 'china-food/62.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'tea' ]
			},
			{
				srcs: {
					thumb: 'china-food/63-thumb.jpg',
					full: 'china-food/63.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/64-thumb.jpg',
					full: 'china-food/64.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/65-thumb.jpg',
					full: 'china-food/65.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/66-thumb.jpg',
					full: 'china-food/66.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/67-thumb.jpg',
					full: 'china-food/67.jpg'
				},
				stereotypes: [ 'tea', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/68-thumb.jpg',
					full: 'china-food/68.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/69-thumb.jpg',
					full: 'china-food/69.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish', 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/70-thumb.jpg',
					full: 'china-food/70.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/71-thumb.jpg',
					full: 'china-food/71.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/72-thumb.jpg',
					full: 'china-food/72.jpg'
				},
				stereotypes: [ 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/73-thumb.jpg',
					full: 'china-food/73.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/74-thumb.jpg',
					full: 'china-food/74.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/75-thumb.jpg',
					full: 'china-food/75.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/76-thumb.jpg',
					full: 'china-food/76.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish', 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/77-thumb.jpg',
					full: 'china-food/77.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/78-thumb.jpg',
					full: 'china-food/78.jpg'
				},
				stereotypes: [ 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/79-thumb.jpg',
					full: 'china-food/79.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/80-thumb.jpg',
					full: 'china-food/80.jpg'
				},
				stereotypes: [ 'tea' ]
			},
			{
				srcs: {
					thumb: 'china-food/81-thumb.jpg',
					full: 'china-food/81.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/82-thumb.jpg',
					full: 'china-food/82.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'cartoon style' ]
			},
			{
				srcs: {
					thumb: 'china-food/83-thumb.jpg',
					full: 'china-food/83.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/84-thumb.jpg',
					full: 'china-food/84.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/85-thumb.jpg',
					full: 'china-food/85.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/86-thumb.jpg',
					full: 'china-food/86.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/87-thumb.jpg',
					full: 'china-food/87.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/88-thumb.jpg',
					full: 'china-food/88.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/89-thumb.jpg',
					full: 'china-food/89.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/90-thumb.jpg',
					full: 'china-food/90.jpg'
				},
				stereotypes: [ 'odd number of chopsticks' ]
			},
			{
				srcs: {
					thumb: 'china-food/91-thumb.jpg',
					full: 'china-food/91.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/92-thumb.jpg',
					full: 'china-food/92.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/93-thumb.jpg',
					full: 'china-food/93.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/94-thumb.jpg',
					full: 'china-food/94.jpg'
				},
				stereotypes: [ 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/95-thumb.jpg',
					full: 'china-food/95.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'citrus garnish' ]
			},
			{
				srcs: {
					thumb: 'china-food/96-thumb.jpg',
					full: 'china-food/96.jpg'
				},
				stereotypes: [ 'odd number of chopsticks', 'tea' ]
			},
			{
				srcs: {
					thumb: 'china-food/97-thumb.jpg',
					full: 'china-food/97.jpg'
				},
				stereotypes: [ '' ]
			},
			{
				srcs: {
					thumb: 'china-food/98-thumb.jpg',
					full: 'china-food/98.jpg'
				},
				stereotypes: [ '' ]
			},
		]
	},
]

export default data