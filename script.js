function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

window.onbeforeunload = function(){
	return "";
}

window.onload = function(){
	var abc = 0, arr = [6,56,6,56,6,56,6,56];

	// elements
	var allPieces = {};
	var dice = document.getElementById('dice');
	var cnv = document.getElementById('cnv');
	var playGame = document.getElementById('playGame');
	var chooseArea = document.getElementById('chooseArea');
	var gameArea = document.getElementById('gameArea');
	var resultArea = document.getElementById('resultArea');
	var notifyBox = document.getElementById('notifyBox');
	var mainBox = document.getElementById('mainBox');
	var turnColor = document.getElementById('turnColor');
	var results = document.getElementById('results');
	var chooseColor = document.getElementsByClassName('chooseColor');

	var cnv2 = document.createElement('canvas');
	cnv2.width = 612;
	cnv2.height = 612;
	cnv2.id = "cnv2";
	cnv2.setAttribute('class','hidden');
	gameArea.appendChild(cnv2);

	var cnv3 = document.createElement('canvas');
	cnv3.width = 612;
	cnv3.height = 612;
	cnv3.id = "cnv3";
	cnv3.setAttribute('class','hidden');
	gameArea.appendChild(cnv3);

	var ctx = cnv.getContext('2d');
	var ctx2 = cnv2.getContext('2d');
	var ctx3 = cnv3.getContext('2d');

	// data variables
	var players = [], initPlayArr = [], winArr = [];
	var bd = 2, red = "#d10000", blue = "#0084ff", yellow = "#f59b00", green = "#04db00";
	var initImg = false, ovImg = false;
	var count6 = 0, rand = 0, gameEnded = false, initPlayers = 0;
	var turnChanged = true, turn, enterHere = true, skipMove = true, wait = false;
	
	// paths 
	var redPath = [[62,265]], bluePath = [[265,549]], yellowPath = [[550,347]], greenPath = [[346,62]];
	var redPathStr = ['r','r','r','r','ur','u','u','u','u','u','r','r','d','d','d','d','d','dr','r','r','r','r','r','d','d','l','l','l','l','l','dl','d','d','d','d','d','l','l','u','u','u','u','u','ul','l','l','l','l','l','u','r','r','r','r','r','r'];
	var bluePathStr = ['u','u','u','u','ul','l','l','l','l','l','u','u','r','r','r','r','r','ur','u','u','u','u','u','r','r','d','d','d','d','d','dr','r','r','r','r','r','d','d','l','l','l','l','l','dl','d','d','d','d','d','l','u','u','u','u','u','u'];
	var yellowPathStr = ['l','l','l','l','dl','d','d','d','d','d','l','l','u','u','u','u','u','ul','l','l','l','l','l','u','u','r','r','r','r','r','ur','u','u','u','u','u','r','r','d','d','d','d','d','dr','r','r','r','r','r','d','l','l','l','l','l','l'];
	var greenPathStr = ['d','d','d','d','dr','r','r','r','r','r','d','d','l','l','l','l','l','dl','d','d','d','d','d','l','l','u','u','u','u','u','ul','l','l','l','l','l','u','u','r','r','r','r','r','ur','u','u','u','u','u','r','d','d','d','d','d','d'];
	
	var pCount = {r:0,b:0,y:0,g:0};
	var checkPoints = [
		{pos: [62,265], r:0,b:0,y:0,g:0},
		{pos: [265,549], r:0,b:0,y:0,g:0},
		{pos: [550,347], r:0,b:0,y:0,g:0},
		{pos: [346,62], r:0,b:0,y:0,g:0},

		{pos: [265,103], r:0,b:0,y:0,g:0},
		{pos: [509,265], r:0,b:0,y:0,g:0},
		{pos: [346,509], r:0,b:0,y:0,g:0},
		{pos: [103,346], r:0,b:0,y:0,g:0},

		{pos: [265,305], r:0,b:0,y:0,g:0},
		{pos: [305,345], r:0,b:0,y:0,g:0},
		{pos: [346,306], r:0,b:0,y:0,g:0},
		{pos: [305,265], r:0,b:0,y:0,g:0}
	];

	for (var i=0; i<=redPathStr.length-1; i++){
		var xR,yR,xB,yB,xY,yY,xG,yG;
		if (i == 0) {
			xR=62; yR=265;
			xB=265; yB=549;
			xY=550; yY=347;
			xG=346; yG=62;
		}

		if (redPathStr[i].match('u')) {
			yR -= 40.65;
		}
		if (redPathStr[i].match('d')) {
			yR += 40.65;
		}
		if (redPathStr[i].match('l')) {
			xR -= 40.65;
		}
		if (redPathStr[i].match('r')) {
			xR += 40.65;
		}
		newPos = [xR,yR];
		redPath.push(newPos);


		if (bluePathStr[i].match('u')) {
			yB -= 40.65;
		}
		if (bluePathStr[i].match('d')) {
			yB += 40.65;
		}
		if (bluePathStr[i].match('l')) {
			xB -= 40.65;
		}
		if (bluePathStr[i].match('r')) {
			xB += 40.65;
		}
		newPos = [xB,yB];
		bluePath.push(newPos);


		if (yellowPathStr[i].match('u')) {
			yY -= 40.65;
		}
		if (yellowPathStr[i].match('d')) {
			yY += 40.65;
		}
		if (yellowPathStr[i].match('l')) {
			xY -= 40.65;
		}
		if (yellowPathStr[i].match('r')) {
			xY += 40.65;
		}
		newPos = [xY,yY];
		yellowPath.push(newPos);


		if (greenPathStr[i].match('u')) {
			yG -= 40.65;
		}
		if (greenPathStr[i].match('d')) {
			yG += 40.65;
		}
		if (greenPathStr[i].match('l')) {
			xG -= 40.65;
		}
		if (greenPathStr[i].match('r')) {
			xG += 40.65;
		}

		newPos = [xG,yG];
		greenPath.push(newPos);
	}

	function getColor(hex){
		if (hex == '#d10000')
			return 'red';
		else if (hex == '#0084ff')
			return 'blue';
		else if (hex == '#f59b00')
			return 'yellow';
		else
			return 'green';
	}

	function isCP(x,y){ // checkpoint checker
		var crdn = [x,y];
		var retn = false;
		for (var i in checkPoints){
			if (Math.abs(checkPoints[i].pos[0] - crdn[0]) <= 5 && 
				Math.abs(checkPoints[i].pos[1] - crdn[1]) <= 5) {
				retn = true;
				break;
			}
		}
		return {val: retn, i: i};
	}

	async function takePiece(ob,x,y,r,color){
		var myPath = [], a = 0;
		myPath = eval(getColor(ob.color)+'Path');

		for (var i = ob.path-1; i != 0;){
			moveTo(ob,myPath[i][0],myPath[i--][1],(a==0),(i==0),false,0); // reverse path
			a++;
			ob.path = i;
			drawArc(x,y,r,0,2*Math.PI,color,1);
			await sleep(50);
		}
		moveTo(ob,ob.x1,ob.y1,true,true,false,0); // go to home
		ob.locked = true;
	}

	async function endGame(){
		for (let i in initPlayArr){
			var thisColor = false;
			for (let j in winArr){
				if (initPlayArr[i] == winArr[j].color) {
					thisColor = true;
					break;
				}
			}
			if (!thisColor) {
				winArr.push({color: initPlayArr[i], pos: 'Lost'});
				break;
			}
		}

		for (var a in winArr){
			createEntry(winArr[a].color, winArr[a].pos);
		}

		await sleep(2000);
		gameEnded = true;
		if (document.getElementById('notifyMsg')) {
			document.getElementById('notifyMsg').remove();
			document.getElementById('notifyBtn').remove();
		}
		notify("This Ludo game has ended!","Proceed");
	}

	function changeTurn(){
		switch(turn){
			case red: turn = blue;
			break;
			case blue: turn = yellow;
			break;
			case yellow: turn = green;
			break;
			case green: turn = red;
			break;
		}

		var okay = false;
		for (var i in players){
			if (turn == players[i])
				okay = true;
		}
		if(!okay){
			changeTurn();
		}
		turnChanged = true;
	}

	function drawArc(x,y,r,sa,ea,color,total){
		ctx.fillStyle = "black";
		ctx.arc(x,y,r,0,sa);
		ctx.lineWidth = bd;
		ctx.beginPath();
		ctx.lineTo(x,y);
		ctx.arc(x,y,r,sa,ea);
		ctx.lineTo(x,y);
		sa = ea;
		ea += 2*Math.PI/total;
		ctx.stroke();
		ctx.fillStyle = color;
		ctx.fill();
		return {sa: sa, ea: ea};
	}

	function notify(txt, btnMsg){
		var newNotify= document.createElement('div');
		newNotify.classList.add('msg');
		newNotify.id = 'notifyMsg';
		newNotify.innerHTML = txt;
		var btn = document.createElement('button');
		btn.classList.add('btn','notify-btn');
		btn.id = 'notifyBtn';
		btn.innerHTML = btnMsg;
		if (btnMsg != 'Proceed') {
			btn.addEventListener('click', function(){
				notifyBox.classList.add('hidden');
				newNotify.remove();
				btn.remove();
				mainBox.style.opacity = 1;
			});
		}
		else{
			btn.addEventListener('click', function(){
				notifyBox.classList.add('hidden');
				newNotify.remove();
				btn.remove();
				mainBox.style.opacity = 1;
				gameArea.classList.add('hidden');
				resultArea.classList.remove('hidden');
			});
		}
		
		notifyBox.appendChild(newNotify);
		notifyBox.appendChild(btn);
		mainBox.style.opacity = 0.5;
		notifyBox.classList.remove('hidden');
	}

	function createEntry(color,pos){
		var newRow = document.createElement('tr');

		var colorData = document.createElement('td');
		colorData.classList.add('resultData','players');
		var txtColor = getColor(color);
		txtColor = txtColor.replace(txtColor[0],txtColor[0].toUpperCase());
		var player = document.createElement('div');
		player.classList.add('player');
		player.innerHTML = txtColor;
		colorData.appendChild(player);

		var colorBox = document.createElement('div');
		colorBox.classList.add('turnColor');
		colorBox.style.backgroundColor = color;

		var posData = document.createElement('td');
		posData.classList.add('resultData','position');
		posData.align = 'right';
		posData.innerHTML = pos;

		colorData.appendChild(colorBox);
		newRow.appendChild(colorData);
		newRow.appendChild(posData);
		results.appendChild(newRow);
	}

	playGame.onclick = function(){ // Play Game button click
		var c = 0;
		players = [];
		for (var i in chooseColor){
			if (chooseColor[i].checked) {
				c++;
				players.push(chooseColor[i].id);
				initPlayArr.push(chooseColor[i].id);
			}
		}
		if (c < 2) {
			notify("You must select at least 2 colours","Ok");
		}
		else {
			chooseArea.classList.add('hidden');
			gameArea.classList.remove('hidden');

			for (var x in players){
				if (players[x] == red){
					allPieces.objR1 = new component('r1',83,83,18,0,2*Math.PI,red);
					allPieces.objR2 = new component('r2',163,83,18,0,2*Math.PI,red);
					allPieces.objR3 = new component('r3',83,163,18,0,2*Math.PI,red);
					allPieces.objR4 = new component('r4',163,163,18,0,2*Math.PI,red);
				}
				else if (players[x] == blue){
					allPieces.objB1 = new component('b1',83,449,18,0,2*Math.PI,blue);
					allPieces.objB2 = new component('b2',162,449,18,0,2*Math.PI,blue);
					allPieces.objB3 = new component('b3',83,529,18,0,2*Math.PI,blue);
					allPieces.objB4 = new component('b4',162,529,18,0,2*Math.PI,blue);
				}
				else if (players[x] == yellow){
					allPieces.objY1 = new component('y1',449,450,18,0,2*Math.PI,yellow);
					allPieces.objY2 = new component('y2',529,450,18,0,2*Math.PI,yellow);
					allPieces.objY3 = new component('y3',449,529,18,0,2*Math.PI,yellow);
					allPieces.objY4 = new component('y4',529,529,18,0,2*Math.PI,yellow);
				}
				else if (players[x] == green){
					allPieces.objG1 = new component('g1',450,83,18,0,2*Math.PI,green);
					allPieces.objG2 = new component('g2',529,83,18,0,2*Math.PI,green);
					allPieces.objG3 = new component('g3',450,163,18,0,2*Math.PI,green);
					allPieces.objG4 = new component('g4',529,163,18,0,2*Math.PI,green);
				}
			}
			initPlayers = c;
			turn = players[0];
			turnColor.style.backgroundColor = turn;
		}
	};

	dice.onclick = async function(){ // on dice click
		if (rand == 0 && !gameEnded) {
			if (turnChanged) {
				count6 = 0;
			}
			rand = Math.floor(Math.random()*6+1);
			if (rand == 6) {
				count6++;
			}
			else{
				count6 = 0;
			}
			if (count6 == 3) {
				while(true){
					rand = Math.floor(Math.random()*6+1);
					if (rand != 6)
						break;
				}
			}
			dice.src = rand+".png";
			turnColor.style.backgroundColor = turn;

			// checking if move is to be skipped
			var tempSkip = true;
			for (var j in allPieces){
				if (allPieces[j].color == turn) {
					if (!((allPieces[j].locked && rand != 6) || (!allPieces[j].locked && allPieces[j].path + rand > 57))) {
						tempSkip = false;
						break;
					}
				}
			}
			if (tempSkip) {
				enterHere = false;
				await sleep(1000);
				skipMove = true;
				rand = 0;
				changeTurn();
				enterHere = true;
				dice.src = "dice.png";
			}
			else {
				skipMove = false;
			}
			cnv.click();
		}
	};

	cnv.onclick = async function(e){ // on canvas click
		if (rand != 0 && !gameEnded) {
			var cbr = cnv.getBoundingClientRect();
			var x = e.clientX - cbr.left;
			var y = e.clientY - cbr.top;
			var myObj = null;

			var allLocked = true;
			for (let j in allPieces){
				if (allPieces[j].color == turn && !allPieces[j].locked) {
					allLocked = false;
				}
			}

			for (var i in allPieces){
				var obj = allPieces[i];
				var dist = Math.sqrt(Math.pow(obj.x-x,2)+Math.pow(obj.y-y,2));
				if(dist <= 20 && allPieces[i].color == turn){ // identifying click on which piece
					myObj = i;
					break;
				}
			}
			if (myObj) {
				if (!allPieces[myObj].locked) { // if this piece is unlocked
					allPieces[myObj].moveSteps(myObj,rand,rand);
					if (wait) {
						turnChanged = false;
						return;
					}

					if (rand == 6) {
						turnChanged = false;
					}
				}
				else { // if this piece is locked
					if (allLocked && rand == 6) {
						turnChanged = false;
						allPieces[myObj].locked = false;
						allPieces[myObj].moveSteps(myObj,1,6);
					}
					if (!allLocked && rand == 6) { // other piece is unlocked
						allPieces[myObj].locked = false;
						allPieces[myObj].moveSteps(myObj,1,6);
						turnChanged = false;
					}
				}
			}
		}
	};

	function component(id,x,y,r,sa,ea,color){
		// setting up properties
		this.id = id;
		this.x1 = x;
		this.y1 = y;
		this.x = x;
		this.y = y;
		this.r = r;
		this.sa = sa;
		this.ea = ea;
		this.color = color;
		this.path = 0;
		this.locked = true;
		this.stacked = false;
		this.win = false;
		drawArc(x,y,r,sa,ea,color,1);

		this.moveSteps = function(obIdx,steps,diceMove){
			wait = false;

			if (allPieces[obIdx].path + steps <= 57) {
				var i = allPieces[obIdx].path, a = 0;
				var myPath = eval(getColor(allPieces[obIdx].color)+'Path');
				var moveInter = setInterval(function(){
					moveTo(allPieces[obIdx],myPath[i][0],myPath[i++][1],(a==0),(a+1==steps),true,diceMove);
					a++;
					allPieces[obIdx].path = i;
					if (a == steps) {
						clearInterval(moveInter);
					}
				},100);
			}
			else if (!skipMove) {
				// if selected piece has extra moves but not to be skipped
				wait = true;
			}
		};
	}

	async function moveTo(obj, newX, newY, fm, lm, strWay, move){
		var turnChanger = true;
		if (strWay) {
			if (move == 6)
				turnChanger = false;
		}

		if (eval(getColor(obj.color)+'Path')[56][0] == newX && eval(getColor(obj.color)+'Path')[56][1] == newY){
			obj.win = true;
			turnChanger = false;
		}

		var allWin = true;
		for (let a in allPieces){
			if (allPieces[a].color == obj.color) {
				if (!allPieces[a].win) {
					allWin = false;
					break;
				}
			}
		}
		if (allWin) {
			turnChanger = true;
			winArr.push({color: obj.color});
			var color = getColor(obj.color);
			color = color.replace(color[0],color[0].toUpperCase());
			for (var i in players){
				if (players[i] == obj.color) {
					players.splice(i,1);
					break;
				}
			}
			if (initPlayers == 2) {
				notify(color+" has won the game!","Ok");
				winArr[0].pos = "Winner";
				endGame();
			}
			else {
				var diff = initPlayers - players.length;
				if (diff == 1) {
					notify(color+" has won the 1st position!","Ok");
					winArr[0].pos = "1st";
				}
				else if (diff == 2){
					notify(color+" has won the 2nd position!","Ok");
					winArr[1].pos = "2nd";
					if (players.length == 1){
						endGame();
					}
				}
				else if (diff == 3){
					notify(color+" has won the 3rd position!","Ok");
					winArr[2].pos = "3rd";
					if (players.length == 1){
						endGame();
					}
				}
			}
		}

		ctx.clearRect(obj.x-obj.r-bd,obj.y-obj.r-bd,2*obj.r+2*bd,2*obj.r+2*bd);
		var CP = null;
		var cpNow = isCP(obj.x,obj.y); // if current position is checkpoint or not
		var z = cpNow.i;

		if (obj.stacked) {
			var total = -1; 
			obj.stacked = false;
			for (var y in allPieces){
				if (allPieces[y].x == obj.x && allPieces[y].y == obj.y) {
					total++;
				}
			}
			var sa = 0, ea = 2*Math.PI/total;
			for (let i = 1; i<=total; i++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,obj.color,total);
				sa = da.sa;
				ea = da.ea;
			}
		}

		if (cpNow.val) { // if current position is a checkpoint
			eval('checkPoints[z].'+getColor(obj.color)[0]+'--');

			var total = checkPoints[z].r+checkPoints[z].b+checkPoints[z].y+checkPoints[z].g;
			var sa = 0, ea = 2*Math.PI/total;

			// drawing partial arcs
			for(var r=1; r<=checkPoints[z].r; r++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,red,total);
				sa = da.sa;
				ea = da.ea;
			}
			for(var b=1; b<=checkPoints[z].b; b++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,blue,total);
				sa = da.sa;
				ea = da.ea;
			}
			for(var y=1; y<=checkPoints[z].y; y++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,yellow,total);
				sa = da.sa;
				ea = da.ea;
			}
			for(var g=1; g<=checkPoints[z].g; g++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,green,total);
				sa = da.sa;
				ea = da.ea;
			}
		}

		if (fm) {
			ctx2.drawImage(cnv,0,0); // saving inital board at first move
			initImg = true;
		}
		if (ovImg) {
			ctx.drawImage(cnv3,0,0); // putting back saved image to original canvas
			ovImg = false;
			ctx3.clearRect(0,0,cnv3.width,cnv3.height);
		}
		if (lm) {
			ctx.drawImage(cnv2,0,0); // putting back initial image to original canvas
			initImg = false;
			ctx2.clearRect(0,0,cnv2.width,cnv2.height);

			// default re-setup
			rand = 0;
			skipMove = true;
			wait = false;
			dice.src = "dice.png";
		}

		var newCP = false, x;
		if (isCP(newX,newY).val) { // if new position is a checkpoint
			let x = isCP(newX,newY).i;
			eval('checkPoints[x].'+getColor(obj.color)[0]+'++');
		}
		for (var a in allPieces){
			if (Math.abs(allPieces[a].x - newX) <= 5 && Math.abs(allPieces[a].y - newY) <= 5) { // overlapping move
				if (lm) { // if last move
					newCP = isCP(newX,newY); // checking if new position is a checkpoint
					if (newCP.val) {
						CP = true;
						x = newCP.i;
						break;
					}
					else{
						if (obj.color == allPieces[a].color){ // same color overlaps
							CP = 'pieceStack';
							obj.stacked = true;
							var total = 1;
							for (var y in allPieces){
								if (allPieces[y].x == newX && allPieces[y].y == newY) {
									total++;
									allPieces[y].stacked = true;
								}
							}
							obj.x = newX;
							obj.y = newY;
							var sa = 0, ea = 2*Math.PI/total;
							// drawing partial arcs
							for (let i = 1; i<=total; i++){
								var da = drawArc(obj.x,obj.y,obj.r,sa,ea,obj.color,total);
								sa = da.sa;
								ea = da.ea;
							}
						}
						else if (strWay) { // takeover move
							CP = false;
							turnChanger = false;
							for (var b in allPieces){
								// identifying which piece is taken over
								if (Math.abs(allPieces[b].x - newX) <= 5 && Math.abs(allPieces[b].y - newY) <= 5 && allPieces[b].color != obj.color) {
									await takePiece(allPieces[b],newX,newY,obj.r,obj.color);
								}
							}
						}
						break;
					}
				}
				else { // normal overlap and go-over move
					ctx.clearRect(obj.x-obj.r-bd,obj.y-obj.r-bd,2*obj.r+2*bd,2*obj.r+2*bd);					ctx3.drawImage(cnv,0,0);
					ovImg = true;

					obj.x = newX;
					obj.y = newY;
					drawArc(obj.x,obj.y,obj.r,obj.sa,obj.ea,obj.color,1);
					break;
				}
			}
		}
		if (CP === false || CP === null || CP === undefined){
			obj.x = newX;
			obj.y = newY;
			drawArc(obj.x,obj.y,obj.r,obj.sa,obj.ea,obj.color,1);
		}
		else if (CP === true) {
			var total; 
			obj.x = newX;
			obj.y = newY;
			total = checkPoints[x].r+checkPoints[x].b+checkPoints[x].y+checkPoints[x].g;
			var sa = 0, ea = 2*Math.PI/total;

			// drawing partial arcs
			for(var r=1; r<=checkPoints[x].r; r++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,red,total);
				sa = da.sa;
				ea = da.ea;
			}
			for(var b=1; b<=checkPoints[x].b; b++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,blue,total);
				sa = da.sa;
				ea = da.ea;
			}
			for(var y=1; y<=checkPoints[x].y; y++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,yellow,total);
				sa = da.sa;
				ea = da.ea;
			}
			for(var g=1; g<=checkPoints[x].g; g++){
				var da = drawArc(obj.x,obj.y,obj.r,sa,ea,green,total);
				sa = da.sa;
				ea = da.ea;
			}
		}

		if (lm) {
			if (strWay && turnChanger) {
				changeTurn();
			}
			else {
				turnChanged = false;
			}
		}
	};

};