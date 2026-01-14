mp.onButtonEvent(mp.MultiplayerButton.A, ControllerButtonEvent.Pressed, function (player2) {
    mp.getPlayerSprite(player2).setKind(SpriteKind.Enemy)
})
mp.onControllerEvent(ControllerEvent.Connected, function (thisPlayer) {
    pizza.setPlayersWith(characters, mp.getPlayerProperty(thisPlayer, mp.PlayerProperty.Number))
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 100)
    mp.changePlayerStateBy(mp.getPlayerBySprite(sprite), MultiplayerState.score, 1)
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (sprite, otherSprite) {
    scene.cameraShake(4, 500)
    mp.changePlayerStateBy(mp.getPlayerBySprite(otherSprite), MultiplayerState.score, -1)
    sprite.setKind(SpriteKind.Player)
    game.splash("Press (A) when everyone is", "ready to start the game")
    music.play(music.createSong(hex`00780004080200`), music.PlaybackMode.UntilDone)
})
mp.onScore(20, function (thisPlayer) {
    game.gameOver(true)
})
let projectile: Sprite = null
let characters: Image[] = []
characters = [
newpizzaassets.red,
img`
    11111111111111111111111111
    1111111111ffffff1111111111
    111111111f888888f111111111
    1111111fff8883333ff1111111
    11111ff888888888338f111111
    1111f888838883998838f11111
    1111f888888888998883f11111
    11ff83888888899983339f1111
    1f838888998cc88883338f1111
    1f888888998cc888888388f111
    11f8c999888ccc88888c88f111
    11f88ccffffcccfffffc88f111
    11f88ccffffcccfffffc88f111
    11f88cccbffcccffbccc88f111
    111f8cee1ffeeeff1eec8f1111
    111f8cee1ffeeeff1eec8f1111
    11f88cee44eeeee44eec8f1111
    11f88ceeeeeeeeeeeeec88f111
    11f88ceeecceeecceeec88f111
    11f888ceeeccccceeec888f111
    111f888ceeeccceeec88ff1111
    111f8888ceeeeeeec888f11111
    1111fffffcccccccffff111111
    111111111fffffff1111111111
    11111111111111111111111111
    11111111111111111111111111
    `,
newpizzaassets.orange,
newpizzaassets.green
]
scene.setBackgroundImage(newpizzaassets.city)
pizza.setPlayersWith(characters, 1)
game.onUpdateInterval(500, function () {
    projectile = sprites.createProjectileFromSide(img`
        . . . . . . b b b b . . . . . . 
        . . . . . . b 4 4 4 b . . . . . 
        . . . . . . b b 4 4 4 b . . . . 
        . . . . . b 4 b b b 4 4 b . . . 
        . . . . b d 5 5 5 4 b 4 4 b . . 
        . . . . b 3 2 3 5 5 4 e 4 4 b . 
        . . . b d 2 2 2 5 7 5 4 e 4 4 e 
        . . . b 5 3 2 3 5 5 5 5 e e e e 
        . . b d 7 5 5 5 3 2 3 5 5 e e e 
        . . b 5 5 5 5 5 2 2 2 5 5 d e e 
        . b 3 2 3 5 7 5 3 2 3 5 d d e 4 
        . b 2 2 2 5 5 5 5 5 5 d d e 4 . 
        b d 3 2 d 5 5 5 d d d 4 4 . . . 
        b 5 5 5 5 d d 4 4 4 4 . . . . . 
        4 d d d 4 4 4 . . . . . . . . . 
        4 4 4 4 . . . . . . . . . . . . 
        `, randint(-100, 100), randint(-100, 100))
})
