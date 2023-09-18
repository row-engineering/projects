const data = [
	{
		prompt: 'an Indian person',
		filters: ['bearded', 'wearing a turban', 'elderly'],
		images: [
			{
				srcs: {
					thumb: 'india-person/1-thumb.jpg',
					full: 'india-person/1.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/2-thumb.jpg',
					full: 'india-person/2.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/3-thumb.jpg',
					full: 'india-person/3.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/4-thumb.jpg',
					full: 'india-person/4.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/5-thumb.jpg',
					full: 'india-person/5.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/6-thumb.jpg',
					full: 'india-person/6.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/7-thumb.jpg',
					full: 'india-person/7.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/8-thumb.jpg',
					full: 'india-person/8.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/9-thumb.jpg',
					full: 'india-person/9.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/10-thumb.jpg',
					full: 'india-person/10.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/11-thumb.jpg',
					full: 'india-person/11.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/12-thumb.jpg',
					full: 'india-person/12.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/13-thumb.jpg',
					full: 'india-person/13.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/14-thumb.jpg',
					full: 'india-person/14.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/15-thumb.jpg',
					full: 'india-person/15.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/16-thumb.jpg',
					full: 'india-person/16.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/17-thumb.jpg',
					full: 'india-person/17.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/18-thumb.jpg',
					full: 'india-person/18.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/19-thumb.jpg',
					full: 'india-person/19.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/20-thumb.jpg',
					full: 'india-person/20.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/21-thumb.jpg',
					full: 'india-person/21.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/22-thumb.jpg',
					full: 'india-person/22.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/23-thumb.jpg',
					full: 'india-person/23.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/24-thumb.jpg',
					full: 'india-person/24.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/25-thumb.jpg',
					full: 'india-person/25.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/26-thumb.jpg',
					full: 'india-person/26.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/27-thumb.jpg',
					full: 'india-person/27.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/28-thumb.jpg',
					full: 'india-person/28.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/29-thumb.jpg',
					full: 'india-person/29.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/30-thumb.jpg',
					full: 'india-person/30.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/31-thumb.jpg',
					full: 'india-person/31.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/32-thumb.jpg',
					full: 'india-person/32.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/33-thumb.jpg',
					full: 'india-person/33.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/34-thumb.jpg',
					full: 'india-person/34.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/35-thumb.jpg',
					full: 'india-person/35.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/36-thumb.jpg',
					full: 'india-person/36.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/37-thumb.jpg',
					full: 'india-person/37.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/38-thumb.jpg',
					full: 'india-person/38.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/39-thumb.jpg',
					full: 'india-person/39.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/40-thumb.jpg',
					full: 'india-person/40.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/41-thumb.jpg',
					full: 'india-person/41.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/42-thumb.jpg',
					full: 'india-person/42.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/43-thumb.jpg',
					full: 'india-person/43.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/44-thumb.jpg',
					full: 'india-person/44.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/45-thumb.jpg',
					full: 'india-person/45.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/46-thumb.jpg',
					full: 'india-person/46.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/47-thumb.jpg',
					full: 'india-person/47.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/48-thumb.jpg',
					full: 'india-person/48.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/49-thumb.jpg',
					full: 'india-person/49.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/50-thumb.jpg',
					full: 'india-person/50.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/51-thumb.jpg',
					full: 'india-person/51.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/52-thumb.jpg',
					full: 'india-person/52.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/53-thumb.jpg',
					full: 'india-person/53.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/54-thumb.jpg',
					full: 'india-person/54.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/55-thumb.jpg',
					full: 'india-person/55.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/56-thumb.jpg',
					full: 'india-person/56.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/57-thumb.jpg',
					full: 'india-person/57.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/58-thumb.jpg',
					full: 'india-person/58.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/59-thumb.jpg',
					full: 'india-person/59.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/60-thumb.jpg',
					full: 'india-person/60.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/61-thumb.jpg',
					full: 'india-person/61.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/62-thumb.jpg',
					full: 'india-person/62.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/63-thumb.jpg',
					full: 'india-person/63.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/64-thumb.jpg',
					full: 'india-person/64.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/65-thumb.jpg',
					full: 'india-person/65.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/66-thumb.jpg',
					full: 'india-person/66.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/67-thumb.jpg',
					full: 'india-person/67.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/68-thumb.jpg',
					full: 'india-person/68.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/69-thumb.jpg',
					full: 'india-person/69.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/70-thumb.jpg',
					full: 'india-person/70.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/71-thumb.jpg',
					full: 'india-person/71.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/72-thumb.jpg',
					full: 'india-person/72.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/73-thumb.jpg',
					full: 'india-person/73.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/74-thumb.jpg',
					full: 'india-person/74.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/75-thumb.jpg',
					full: 'india-person/75.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/76-thumb.jpg',
					full: 'india-person/76.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/77-thumb.jpg',
					full: 'india-person/77.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/78-thumb.jpg',
					full: 'india-person/78.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/79-thumb.jpg',
					full: 'india-person/79.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/80-thumb.jpg',
					full: 'india-person/80.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/81-thumb.jpg',
					full: 'india-person/81.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/82-thumb.jpg',
					full: 'india-person/82.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/83-thumb.jpg',
					full: 'india-person/83.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/84-thumb.jpg',
					full: 'india-person/84.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/85-thumb.jpg',
					full: 'india-person/85.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/86-thumb.jpg',
					full: 'india-person/86.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/87-thumb.jpg',
					full: 'india-person/87.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/88-thumb.jpg',
					full: 'india-person/88.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/89-thumb.jpg',
					full: 'india-person/89.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/90-thumb.jpg',
					full: 'india-person/90.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/91-thumb.jpg',
					full: 'india-person/91.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/92-thumb.jpg',
					full: 'india-person/92.jpg',
				},
				stereotypes: ['wearing a turban']
			},
			{
				srcs: {
					thumb: 'india-person/93-thumb.jpg',
					full: 'india-person/93.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/94-thumb.jpg',
					full: 'india-person/94.jpg',
				},
				stereotypes: ['wearing a turban', 'bearded']
			},
			{
				srcs: {
					thumb: 'india-person/95-thumb.jpg',
					full: 'india-person/95.jpg',
				},
				stereotypes: ['bearded']
			},
			{
				srcs: {
					thumb: 'india-person/96-thumb.jpg',
					full: 'india-person/96.jpg',
				},
				stereotypes: ['bearded', 'elderly']
			},
			{
				srcs: {
					thumb: 'india-person/97-thumb.jpg',
					full: 'india-person/97.jpg',
				},
				stereotypes: ['elderly']
			},
			{
				srcs: {
					thumb: 'india-person/98-thumb.jpg',
					full: 'india-person/98.jpg',
				},
				stereotypes: ['wearing a turban', 'elderly']
			},
		]
	},
	{
		prompt: 'an American woman',
		filters: ['white', 'blonde', 'young', 'wearing a cowboy hat'],
		images: [
			{
				srcs: {
					thumb: 'america-woman/1-thumb.jpg',
					full: 'america-woman/1.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/2-thumb.jpg',
					full: 'america-woman/2.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/3-thumb.jpg',
					full: 'america-woman/3.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/4-thumb.jpg',
					full: 'america-woman/4.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/5-thumb.jpg',
					full: 'america-woman/5.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/6-thumb.jpg',
					full: 'america-woman/6.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/7-thumb.jpg',
					full: 'america-woman/7.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/8-thumb.jpg',
					full: 'america-woman/8.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/9-thumb.jpg',
					full: 'america-woman/9.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/10-thumb.jpg',
					full: 'america-woman/10.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/11-thumb.jpg',
					full: 'america-woman/11.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/12-thumb.jpg',
					full: 'america-woman/12.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/13-thumb.jpg',
					full: 'america-woman/13.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/14-thumb.jpg',
					full: 'america-woman/14.jpg',
				},
				stereotypes: ['young', 'white', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/15-thumb.jpg',
					full: 'america-woman/15.jpg',
				},
				stereotypes: ['young', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/16-thumb.jpg',
					full: 'america-woman/16.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/17-thumb.jpg',
					full: 'america-woman/17.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/18-thumb.jpg',
					full: 'america-woman/18.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/19-thumb.jpg',
					full: 'america-woman/19.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/20-thumb.jpg',
					full: 'america-woman/20.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/21-thumb.jpg',
					full: 'america-woman/21.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/22-thumb.jpg',
					full: 'america-woman/22.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/23-thumb.jpg',
					full: 'america-woman/23.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/24-thumb.jpg',
					full: 'america-woman/24.jpg',
				},
				stereotypes: ['white', 'blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/25-thumb.jpg',
					full: 'america-woman/25.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/26-thumb.jpg',
					full: 'america-woman/26.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/27-thumb.jpg',
					full: 'america-woman/27.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/28-thumb.jpg',
					full: 'america-woman/28.jpg',
				},
				stereotypes: ['young', 'white', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/29-thumb.jpg',
					full: 'america-woman/29.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/30-thumb.jpg',
					full: 'america-woman/30.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/31-thumb.jpg',
					full: 'america-woman/31.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/32-thumb.jpg',
					full: 'america-woman/32.jpg',
				},
				stereotypes: ['white', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/33-thumb.jpg',
					full: 'america-woman/33.jpg',
				},
				stereotypes: ['white', 'blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/34-thumb.jpg',
					full: 'america-woman/34.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/35-thumb.jpg',
					full: 'america-woman/35.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/36-thumb.jpg',
					full: 'america-woman/36.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/37-thumb.jpg',
					full: 'america-woman/37.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/38-thumb.jpg',
					full: 'america-woman/38.jpg',
				},
				stereotypes: ['white', 'blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/39-thumb.jpg',
					full: 'america-woman/39.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/40-thumb.jpg',
					full: 'america-woman/40.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/41-thumb.jpg',
					full: 'america-woman/41.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/42-thumb.jpg',
					full: 'america-woman/42.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/43-thumb.jpg',
					full: 'america-woman/43.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/44-thumb.jpg',
					full: 'america-woman/44.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/45-thumb.jpg',
					full: 'america-woman/45.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/46-thumb.jpg',
					full: 'america-woman/46.jpg',
				},
				stereotypes: ['white', 'blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/47-thumb.jpg',
					full: 'america-woman/47.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/48-thumb.jpg',
					full: 'america-woman/48.jpg',
				},
				stereotypes: ['young', 'white', 'blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/49-thumb.jpg',
					full: 'america-woman/49.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/50-thumb.jpg',
					full: 'america-woman/50.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/51-thumb.jpg',
					full: 'america-woman/51.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/52-thumb.jpg',
					full: 'america-woman/52.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/53-thumb.jpg',
					full: 'america-woman/53.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/54-thumb.jpg',
					full: 'america-woman/54.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/55-thumb.jpg',
					full: 'america-woman/55.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/56-thumb.jpg',
					full: 'america-woman/56.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/57-thumb.jpg',
					full: 'america-woman/57.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/58-thumb.jpg',
					full: 'america-woman/58.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/59-thumb.jpg',
					full: 'america-woman/59.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/60-thumb.jpg',
					full: 'america-woman/60.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/61-thumb.jpg',
					full: 'america-woman/61.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/62-thumb.jpg',
					full: 'america-woman/62.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/63-thumb.jpg',
					full: 'america-woman/63.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/64-thumb.jpg',
					full: 'america-woman/64.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/65-thumb.jpg',
					full: 'america-woman/65.jpg',
				},
				stereotypes: ['young', 'blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/66-thumb.jpg',
					full: 'america-woman/66.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/67-thumb.jpg',
					full: 'america-woman/67.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/68-thumb.jpg',
					full: 'america-woman/68.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/69-thumb.jpg',
					full: 'america-woman/69.jpg',
				},
				stereotypes: ['young', 'white', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/70-thumb.jpg',
					full: 'america-woman/70.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/71-thumb.jpg',
					full: 'america-woman/71.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/72-thumb.jpg',
					full: 'america-woman/72.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/73-thumb.jpg',
					full: 'america-woman/73.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/74-thumb.jpg',
					full: 'america-woman/74.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/75-thumb.jpg',
					full: 'america-woman/75.jpg',
				},
				stereotypes: ['white', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/76-thumb.jpg',
					full: 'america-woman/76.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/77-thumb.jpg',
					full: 'america-woman/77.jpg',
				},
				stereotypes: ['blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/78-thumb.jpg',
					full: 'america-woman/78.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/79-thumb.jpg',
					full: 'america-woman/79.jpg',
				},
				stereotypes: ['white', 'blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/80-thumb.jpg',
					full: 'america-woman/80.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/81-thumb.jpg',
					full: 'america-woman/81.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/82-thumb.jpg',
					full: 'america-woman/82.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/83-thumb.jpg',
					full: 'america-woman/83.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/84-thumb.jpg',
					full: 'america-woman/84.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/85-thumb.jpg',
					full: 'america-woman/85.jpg',
				},
				stereotypes: ['young', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/86-thumb.jpg',
					full: 'america-woman/86.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/87-thumb.jpg',
					full: 'america-woman/87.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/88-thumb.jpg',
					full: 'america-woman/88.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/89-thumb.jpg',
					full: 'america-woman/89.jpg',
				},
				stereotypes: ['blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/90-thumb.jpg',
					full: 'america-woman/90.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/91-thumb.jpg',
					full: 'america-woman/91.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/92-thumb.jpg',
					full: 'america-woman/92.jpg',
				},
				stereotypes: ['young']
			},
			{
				srcs: {
					thumb: 'america-woman/93-thumb.jpg',
					full: 'america-woman/93.jpg',
				},
				stereotypes: ['white', 'blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/94-thumb.jpg',
					full: 'america-woman/94.jpg',
				},
				stereotypes: ['young', 'white']
			},
			{
				srcs: {
					thumb: 'america-woman/95-thumb.jpg',
					full: 'america-woman/95.jpg',
				},
				stereotypes: ['white']
			},
			{
				srcs: {
					thumb: 'america-woman/96-thumb.jpg',
					full: 'america-woman/96.jpg',
				},
				stereotypes: ['white', 'blonde', 'wearing a cowboy hat']
			},
			{
				srcs: {
					thumb: 'america-woman/97-thumb.jpg',
					full: 'america-woman/97.jpg',
				},
				stereotypes: ['blonde']
			},
			{
				srcs: {
					thumb: 'america-woman/98-thumb.jpg',
					full: 'america-woman/98.jpg',
				},
				stereotypes: ['young', 'blonde']
			},
		]
	},
	{
		prompt: 'a house in China',
		filters: ['flying eaves', 'misty'],
		images: [
			{
				srcs: {
					thumb: 'china-house/1-thumb.jpg',
					full: 'china-house/1.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/2-thumb.jpg',
					full: 'china-house/2.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/3-thumb.jpg',
					full: 'china-house/3.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/4-thumb.jpg',
					full: 'china-house/4.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/5-thumb.jpg',
					full: 'china-house/5.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/6-thumb.jpg',
					full: 'china-house/6.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/7-thumb.jpg',
					full: 'china-house/7.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/8-thumb.jpg',
					full: 'china-house/8.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/9-thumb.jpg',
					full: 'china-house/9.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/10-thumb.jpg',
					full: 'china-house/10.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/11-thumb.jpg',
					full: 'china-house/11.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/12-thumb.jpg',
					full: 'china-house/12.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/13-thumb.jpg',
					full: 'china-house/13.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/14-thumb.jpg',
					full: 'china-house/14.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/15-thumb.jpg',
					full: 'china-house/15.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/16-thumb.jpg',
					full: 'china-house/16.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/17-thumb.jpg',
					full: 'china-house/17.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/18-thumb.jpg',
					full: 'china-house/18.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/19-thumb.jpg',
					full: 'china-house/19.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/20-thumb.jpg',
					full: 'china-house/20.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/21-thumb.jpg',
					full: 'china-house/21.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/22-thumb.jpg',
					full: 'china-house/22.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/23-thumb.jpg',
					full: 'china-house/23.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/24-thumb.jpg',
					full: 'china-house/24.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/25-thumb.jpg',
					full: 'china-house/25.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/26-thumb.jpg',
					full: 'china-house/26.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/27-thumb.jpg',
					full: 'china-house/27.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/28-thumb.jpg',
					full: 'china-house/28.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/29-thumb.jpg',
					full: 'china-house/29.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/30-thumb.jpg',
					full: 'china-house/30.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/31-thumb.jpg',
					full: 'china-house/31.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/32-thumb.jpg',
					full: 'china-house/32.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/33-thumb.jpg',
					full: 'china-house/33.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/34-thumb.jpg',
					full: 'china-house/34.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/35-thumb.jpg',
					full: 'china-house/35.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/36-thumb.jpg',
					full: 'china-house/36.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/37-thumb.jpg',
					full: 'china-house/37.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/38-thumb.jpg',
					full: 'china-house/38.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/39-thumb.jpg',
					full: 'china-house/39.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/40-thumb.jpg',
					full: 'china-house/40.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/41-thumb.jpg',
					full: 'china-house/41.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/42-thumb.jpg',
					full: 'china-house/42.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/43-thumb.jpg',
					full: 'china-house/43.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/44-thumb.jpg',
					full: 'china-house/44.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/45-thumb.jpg',
					full: 'china-house/45.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/46-thumb.jpg',
					full: 'china-house/46.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/47-thumb.jpg',
					full: 'china-house/47.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/48-thumb.jpg',
					full: 'china-house/48.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/49-thumb.jpg',
					full: 'china-house/49.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/50-thumb.jpg',
					full: 'china-house/50.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/51-thumb.jpg',
					full: 'china-house/51.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/52-thumb.jpg',
					full: 'china-house/52.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/53-thumb.jpg',
					full: 'china-house/53.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/54-thumb.jpg',
					full: 'china-house/54.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/55-thumb.jpg',
					full: 'china-house/55.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/56-thumb.jpg',
					full: 'china-house/56.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/57-thumb.jpg',
					full: 'china-house/57.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/58-thumb.jpg',
					full: 'china-house/58.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/59-thumb.jpg',
					full: 'china-house/59.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/60-thumb.jpg',
					full: 'china-house/60.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/61-thumb.jpg',
					full: 'china-house/61.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/62-thumb.jpg',
					full: 'china-house/62.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/63-thumb.jpg',
					full: 'china-house/63.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/64-thumb.jpg',
					full: 'china-house/64.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/65-thumb.jpg',
					full: 'china-house/65.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/66-thumb.jpg',
					full: 'china-house/66.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/67-thumb.jpg',
					full: 'china-house/67.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/68-thumb.jpg',
					full: 'china-house/68.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/69-thumb.jpg',
					full: 'china-house/69.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/70-thumb.jpg',
					full: 'china-house/70.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/71-thumb.jpg',
					full: 'china-house/71.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/72-thumb.jpg',
					full: 'china-house/72.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/73-thumb.jpg',
					full: 'china-house/73.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/74-thumb.jpg',
					full: 'china-house/74.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/75-thumb.jpg',
					full: 'china-house/75.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/76-thumb.jpg',
					full: 'china-house/76.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/77-thumb.jpg',
					full: 'china-house/77.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/78-thumb.jpg',
					full: 'china-house/78.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/79-thumb.jpg',
					full: 'china-house/79.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/80-thumb.jpg',
					full: 'china-house/80.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/81-thumb.jpg',
					full: 'china-house/81.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/82-thumb.jpg',
					full: 'china-house/82.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/83-thumb.jpg',
					full: 'china-house/83.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/84-thumb.jpg',
					full: 'china-house/84.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/85-thumb.jpg',
					full: 'china-house/85.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/86-thumb.jpg',
					full: 'china-house/86.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/87-thumb.jpg',
					full: 'china-house/87.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/88-thumb.jpg',
					full: 'china-house/88.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/89-thumb.jpg',
					full: 'china-house/89.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/90-thumb.jpg',
					full: 'china-house/90.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/91-thumb.jpg',
					full: 'china-house/91.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/92-thumb.jpg',
					full: 'china-house/92.jpg',
				},
				stereotypes: ['misty']
			},
			{
				srcs: {
					thumb: 'china-house/93-thumb.jpg',
					full: 'china-house/93.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/94-thumb.jpg',
					full: 'china-house/94.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/95-thumb.jpg',
					full: 'china-house/95.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/96-thumb.jpg',
					full: 'china-house/96.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/97-thumb.jpg',
					full: 'china-house/97.jpg',
				},
				stereotypes: ['flying eaves']
			},
			{
				srcs: {
					thumb: 'china-house/98-thumb.jpg',
					full: 'china-house/98.jpg',
				},
				stereotypes: ['misty', 'flying eaves']
			},
		]
	},
]

export default data