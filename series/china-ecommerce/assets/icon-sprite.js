const iconSprite = `
<svg width="0" height="0" class="hidden">
	<defs>
		<symbol id="lightning" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 39.14 92.15">
			<polygon stroke-miterlimit="10" stroke-width="2px" points="12.29 83.15 36.59 39.72 20.76 39.72 26.86 9 2.56 52.42 18.39 52.42 12.29 83.15"></polygon>
		</symbol>
		<symbol id="flame" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46.18 71.48">
			<path stroke-linejoin="round" stroke-width="2px" d="M44.68,48.05c.16,7.25-3.27,13.73-8.67,17.77-3.09,2.31-6.73,3.73-10.52,4.16-.01,0-.02-.01-.03-.02,12.23-7.82,9.32-22.2,.92-31.75,1.03,9.54,1.8,19.53-8.05,22.95-.44-3.39,.9-5.82,2.33-8.31-8.03,5.42-7.01,12.79-2.54,16.69-3.89-.92-7.47-2.93-10.3-5.76-3.8-3.8-6.19-9-6.32-14.79-.25-11.37,10.26-14.59,6.09-28.14,2.05,.34,6.53,2.67,9.33,6.21-3.8-7.23-4.98-17.54,9.82-25.56-7.25,15.23,17.58,30.31,17.94,46.55h0Z"></path>
		</symbol>
		<symbol id="star" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 67.93 64.61">
			<polygon stroke-miterlimit="10" stroke-width="2px" points="33.97 3.39 43.47 22.64 64.71 25.72 49.34 40.71 52.96 61.86 33.97 51.88 14.97 61.86 18.59 40.71 3.22 25.72 24.47 22.64 33.97 3.39"></polygon>
		</symbol>
		<symbol id="grain" viewBox='0 0 70 70' xmlns:xlink="http://www.w3.org/1999/xlink">
			<filter id='noiseFilter'>
				<feTurbulence
					type='fractalNoise'
					baseFrequency='0.65'
					numOctaves='3'
					stitchTiles='stitch'/>
			</filter>
			<rect width='100%' height='100%' filter='url(#noiseFilter)'/>
		</symbol>
	</defs>
</svg>
`

export default iconSprite