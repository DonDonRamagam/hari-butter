namespace SpriteKind {
    export const fallerchandelier = SpriteKind.create()
    export const mum = SpriteKind.create()
    export const dad = SpriteKind.create()
    export const logo = SpriteKind.create()
    export const MAhologo = SpriteKind.create()
    export const gyfffyujgrv = SpriteKind.create()
    export const urarizzard = SpriteKind.create()
    export const portal = SpriteKind.create()
    export const britishman = SpriteKind.create()
    export const camera = SpriteKind.create()
    export const rewindtimeprojectile = SpriteKind.create()
    export const bus = SpriteKind.create()
    export const Player2 = SpriteKind.create()
    export const train = SpriteKind.create()
    export const kulfi = SpriteKind.create()
    export const explodingkulfi = SpriteKind.create()
    export const Will = SpriteKind.create()
    export const bullet = SpriteKind.create()
    export const elephant = SpriteKind.create()
    export const cat = SpriteKind.create()
    export const NNNNNNNNNNNNNNYAAAAAAAAAAHHHHHHHHHHHHHHHHHH = SpriteKind.create()
    export const bag = SpriteKind.create()
    export const animal = SpriteKind.create()
    export const nametag = SpriteKind.create()
}
namespace StatusBarKind {
    export const KulfiHealth = StatusBarKind.create()
    export const WillHealth = StatusBarKind.create()
}
function arrownametags () {
    mySprite11.follow(mySprite)
    mySprite12.follow(mySprite2)
    mySprite13.follow(mySprite3)
    mySprite14.follow(mySprite4)
    mySprite11.setFlag(SpriteFlag.Ghost, true)
    mySprite12.setFlag(SpriteFlag.Ghost, true)
    mySprite13.setFlag(SpriteFlag.Ghost, true)
    mySprite14.setFlag(SpriteFlag.Ghost, true)
    mySprite11.setStayInScreen(true)
    mySprite12.setStayInScreen(true)
    mySprite13.setStayInScreen(true)
    mySprite14.setStayInScreen(true)
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Will, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.setLife(0)
    } else {
    	
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.setLife(0)
    } else {
    	
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.setLife(0)
    } else {
    	
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.setLife(0)
    } else {
    	
    }
})
controller.player2.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Repeated, function () {
    mySprite2.vy = -50
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.explodingkulfi, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite)
})
function rundonanimations () {
    characterAnimations.loopFrames(
    mySprite2,
    assets.animation`myAnim12`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    mySprite2,
    assets.animation`myAnim13`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    mySprite2,
    assets.animation`myAnim14`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    mySprite2,
    assets.animation`myAnim15`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    mySprite2,
    assets.animation`myAnim16`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.MovingDown)
    )
    characterAnimations.loopFrames(
    mySprite2,
    assets.animation`myAnim17`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.MovingDown)
    )
}
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (mySprite.isHittingTile(CollisionDirection.Bottom)) {
        effects.clearParticles(mySprite)
    }
    if (mySprite2.isHittingTile(CollisionDirection.Bottom)) {
        effects.clearParticles(mySprite2)
    }
    if (mySprite3.isHittingTile(CollisionDirection.Bottom)) {
        effects.clearParticles(mySprite3)
    }
    if (mySprite.isHittingTile(CollisionDirection.Bottom)) {
        effects.clearParticles(mySprite4)
    }
    if (mySprite.tileKindAt(TileDirection.Bottom, assets.tile`myTile21`)) {
        tiles.setWallAt(mySprite.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom), false)
        chandelier = sprites.create(assets.image`myImage`, SpriteKind.fallerchandelier)
        chandelier.startEffect(effects.fire)
        tiles.placeOnRandomTile(chandelier, assets.tile`myTile21`)
        chandelier.ay = 400
        tiles.setTileAt(mySprite.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom), assets.tile`transparency16`)
    } else {
    	
    }
})
controller.player3.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    _3running = true
    if (!(cooldown3)) {
        if (right) {
            projectile3 = sprites.createProjectileFromSprite(assets.image`myImage4`, mySprite3, 100, 0)
            projectile3.startEffect(effects.hearts)
            cooldown3 = true
            timer.background(function () {
                pause(200)
                cooldown3 = false
            })
            animation.runImageAnimation(
            mySprite3,
            assets.animation`myAnim33`,
            50,
            false
            )
        }
        if (left) {
            projectile3 = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . e e e e e . e . e . 
                . . . . . e e e e e e e . . . . 
                . . . . e e e e e e e e . e . e 
                . . . . e e e e e e e e . . . . 
                . . . . . e e e e e e e . . e . 
                . . . . . . e e e e e . e . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite3, -100, 0)
            projectile3.startEffect(effects.hearts)
            cooldown3 = true
            timer.background(function () {
                pause(200)
                cooldown3 = false
            })
            animation.runImageAnimation(
            mySprite3,
            assets.animation`myAnim31`,
            50,
            false
            )
        }
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Will, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    // change back to -1
    statusbar2.value += -2
})
controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    _2running = true
    if (!(cooldown2)) {
        if (right) {
            projectile2 = sprites.createProjectileFromSprite(assets.image`myImage3`, mySprite2, 300, 0)
            projectile2.ay = 200
            projectile2.startEffect(effects.fire)
            cooldown2 = true
            timer.background(function () {
                pause(200)
                cooldown2 = false
            })
            animation.runImageAnimation(
            mySprite2,
            assets.animation`myAnim19`,
            50,
            false
            )
        }
        if (left) {
            projectile2 = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . 2 2 2 . . . . . 
                . . . . . . 2 2 2 4 2 2 . . . . 
                . . . . . 2 2 4 4 4 4 2 . . . . 
                . . . . 2 2 4 4 5 5 5 5 . . . . 
                . . . . 2 2 4 4 5 5 5 5 . . . . 
                . . . . . 2 2 4 4 4 4 2 . . . . 
                . . . . . . 2 2 2 4 2 2 . . . . 
                . . . . . . . . 2 2 2 . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite2, -300, 0)
            projectile2.ay = 200
            projectile2.startEffect(effects.fire)
            cooldown2 = true
            timer.background(function () {
                pause(200)
                cooldown2 = false
            })
            animation.runImageAnimation(
            mySprite2,
            assets.animation`myAnim20`,
            50,
            false
            )
        }
    }
})
controller.player4.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    _4running = true
    if (!(cooldown4)) {
        if (right) {
            projectile4 = sprites.createProjectileFromSprite(assets.image`myImage5`, mySprite4, 100, 0)
            projectile4.startEffect(effects.fountain)
            cooldown4 = true
            timer.background(function () {
                pause(200)
                cooldown4 = false
            })
            animation.runImageAnimation(
            mySprite4,
            assets.animation`myAnim53`,
            50,
            false
            )
            projectile4.setKind(SpriteKind.rewindtimeprojectile)
        }
        if (left) {
            projectile4 = sprites.createProjectileFromSprite(assets.image`myImage6`, mySprite4, -100, 0)
            projectile4.startEffect(effects.fountain)
            cooldown4 = true
            timer.background(function () {
                pause(200)
                cooldown4 = false
            })
            animation.runImageAnimation(
            mySprite4,
            assets.animation`myAnim52`,
            50,
            false
            )
            projectile4.setKind(SpriteKind.rewindtimeprojectile)
        }
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    running = true
    if (!(COoldown)) {
        if (right) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . 5 5 5 5 5 5 5 5 . . . . 
                . . . . 5 5 5 5 5 5 5 5 . . . . 
                . . . . 5 5 5 5 5 5 5 5 . . . . 
                . . . . 5 5 5 5 5 5 5 5 . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, 100, randint(0, -100))
            timer.background(function () {
                pause(100)
                projectile.ay = 200
                projectile.startEffect(effects.spray)
            })
            COoldown = true
            timer.background(function () {
                pause(200)
                COoldown = false
            })
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim8`,
            50,
            false
            )
        }
        if (left) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . 5 5 5 5 5 5 5 5 . . . . 
                . . . . 5 5 5 5 5 5 5 5 . . . . 
                . . . . 5 5 5 5 5 5 5 5 . . . . 
                . . . . 5 5 5 5 5 5 5 5 . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, mySprite, -100, randint(0, -100))
            projectile.startEffect(effects.spray)
            timer.background(function () {
                pause(100)
                projectile.ay = 200
            })
            COoldown = true
            timer.background(function () {
                pause(200)
                COoldown = false
            })
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim9`,
            50,
            false
            )
        }
    }
})
controller.player4.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Released, function () {
    _4running = false
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (titlescreen) {
        titlescreen = false
        start_game()
    } else {
        if (mySprite.isHittingTile(CollisionDirection.Bottom)) {
            mySprite.vy = -150
            double_jump = true
        } else {
            if (controller.A.isPressed() && double_jump) {
                mySprite.vy = -150
                scene.cameraShake(4, 500)
                mySprite.startEffect(effects.fire)
                animation.runImageAnimation(
                mySprite,
                assets.animation`myAnim7`,
                50,
                false
                )
                double_jump = false
            }
        }
    }
})
sprites.onOverlap(SpriteKind.rewindtimeprojectile, SpriteKind.britishman, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    otherSprite.x += 32
})
controller.player2.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (mySprite2.isHittingTile(CollisionDirection.Bottom)) {
        mySprite2.vy = -150
        _2doublejump = true
    } else {
        if (controller.player2.isPressed(ControllerButton.A) && _2doublejump) {
            mySprite2.vy = -150
            scene.cameraShake(4, 500)
            mySprite2.startEffect(effects.fire)
            animation.runImageAnimation(
            mySprite2,
            assets.animation`myAnim18`,
            50,
            false
            )
            _2doublejump = false
        }
    }
})
info.player4.onLifeZero(function () {
    mySprite4.setFlag(SpriteFlag.Ghost, true)
    animation.runImageAnimation(
    mySprite4,
    assets.animation`myAnim47`,
    50,
    true
    )
    animation.runMovementAnimation(
    mySprite4,
    animation.animationPresets(animation.flyToCenter),
    2000,
    false
    )
    scene.cameraShake(8, 2000)
    timer.background(function () {
        pause(2000)
        sprites.destroy(mySprite4, effects.disintegrate, 2000)
    })
})
function runtitlescreen () {
    scroller.setBackgroundScrollOffset(0, 0)
    scene.setBackgroundImage(assets.image`myImage1`)
    scroller.scrollBackgroundWithSpeed(0, -50)
    scene.centerCameraAt(0, 0)
    Harilogo = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.MAhologo)
    Harilogo.setPosition(80, 68)
    Harilogo.sayText("Hari Butter - The Videogame")
    gggggfghhfncn = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.gyfffyujgrv)
    gggggfghhfncn.setPosition(80, 86)
    gggggfghhfncn.sayText("Press (A) To Start")
    titlescreen = true
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.bag, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.changeLifeBy(-1)
    } else {
    	
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.changeLifeBy(-1)
    } else {
    	
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.changeLifeBy(-1)
    } else {
    	
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.changeLifeBy(-1)
    } else {
    	
    }
    sprites.destroy(otherSprite)
})
controller.player3.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Repeated, function () {
    mySprite3.vy = -50
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile12`, function (sprite, location) {
    level1no3 = false
    level2 = true
    sprites.destroy(mySprite5)
    scene.setBackgroundColor(0)
    scene.setBackgroundImage(img`
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999966666699969999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999996999999999999969999999999999999999999999966999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999996999999999999999999999996666669
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999996999969999999999999999999999996669
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999996999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999996999
        9999999999999999999999999999999999999999dd9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999dcb999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999699999
        999999999999999999999999999999999999999ddcb999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999669999
        999999999999999999999999999999999999999dbcbb99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999969999999999996999699996
        999999999999999999999999666999999999999dcccc99999999999699999999999999999999999999999999969999999999999999999999999999999999999999999999999999999999999999996999
        99999999999999999999999996699999999999dbccccb9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999699999
        99999999999999999999999996699699999999dbbccbb9999999699999999999999999999999999999999999999999999999999999999999999999969999999999999999969999999999999969999966
        9999999999999999966999996699999999999ddcbcccbb999996999999999999999996999999999999999999999999999999999999999999999999999999699999999999999999999999699999999969
        9999999999999999969999999999999999999dbcccccbb999999999999999999999999999699969999999999999999999999999999999999999999999999999999999999999999999669699969999966
        699969999999999999999999999999666699cdccbcbcccc699999ddddd9969999dbbb9999999699999999999969999999999999999999999999999999999999999999999999696999999969999999996
        999999999999999999999999999999666696dcbbbcbbbccb99999dbbdb99dd999ddbb9999999999999999999999996999999999999999999999999999969669999999999999999699999969999999999
        696999999999999999969999999699999996dccccccccccb99969dcccb9ddcc9ddccb6696999999699999999969999999996999999999999999999999666669999999999999999966669696999699999
        69999699999999999999999999999999669dccccbbbbccccb6966dbcbb9dccc9dbcbb6699999999999999999999999999999999999999999966669966699669999999699999696969996669666669996
        6999999999999999999969969999999966bdbbbbbbbbbbbbbb966dbccb9dbbb6dbbcc6699999999966999999999999999999996999999669966699669996969999999999996666999996699966666666
        9999999999999999999999999999999999dbbcccccccccbbbb666dcccbbdccbbccccc6669669669966999966669999999699996999999999966996969996969996999996666666669666666666666666
        9999999999999999999699999999999999bcccccccccccccbb6666bcbbcccbbccbcbb6666669999666666996969996669999699999999999999999996999699969966699999999666666666666666666
        999999996699999699999669999999999999cccccccccccc666666bccbcccccccccbb66966666996666669669969966969996999999999999999999999996999669ff6999996996666666666666666ff
        999999999969999669966699999999999999ccbbbbbbcccc666666cccbbbbbbcccccc66966999996996669999999999999966996969999999966669999996696999f969966666666666666666666ffff
        999999999999669996966996699999999999bbcbbccbbbbb6666666bbbcbbbccbbbb66666666996669966666999669999966699666999999966966999699669966ff96666669666666666666666fffff
        999996699696669996999999969999999999bbcbbbbbbbbb66666666bccccccccbb666666666666966966966666669666966696699666999669669666996666666f6666666666666666666666fffffff
        666996666666699966999999999699999999bbbbcccbbbbb66666666dccccccccc6666666666666666666666666666666666666666666666669666666666666666f666666666666666666666ffffffff
        666666666666999666696699999966999999bccccccccccb66666666dccbbbbbcc6666666666666666666666666666666666696666666666666666666666666666f66666666666666666666fffffffff
        6666666666666666666669699969999999999cccccccccc966666666dcbbbccbbc6666666666666666666666666666666666666666666666666666666666666666f666666ff66666666666ffffffffff
        66666666666666666666b9699999969999b696bcccccccb6f6666666ccbbbbcccc666666666666ff6666666666666666666666666666666666666666666666ff66ff66666ff666666666ffffffffffff
        666666666666666666dddbbb9dddd699ddb9bb9ccbbbbbfbbddddb666bbccbbbbcbb66666666666f66666666666666666666666666666666666666666666666ff66f666666f66666666fffffffffffff
        666666666666666666dbbbbfdbbdbbbbbbbb64bccbbbbccdddbbbbbbbcbbbbbbbcc66bbbbbb6666f69666666666666666666666666666666666666666666666fff6ff66666f6f6666fffffffffffffff
        b6666666b6b6b66666dbbbbfbbbbbbb6bbbb64bbbbbbbccbbcbbcbbcccbbbccbbccbb6b44466666f66666666666666666666666666666f6666666666666666666f66ff6666fff66fffffffffffffffff
        b6666666b6b6bb66b6dccccbfcccccbbcccb444bbcbccbcbbbbbcbbbccbbbccbbc4bb66bbb444b6666666666666666666666666666666ff6666666666666666666f66f6666ff66ffffffffffffffffff
        bb6b66bb64bb64bb66dbbbbbbbbbbbbbbcbb444bccbbbccbbcccbbbbccbbbbbbbc44464444bb4b6f66bf6666666666666666666666666ff6666666666666666666ffff6666f66fffffffffffffffffff
        444466bb44464446b6bccbbbbcbcccbbccbc444bbbbbbcccccccccbbbcbbbbcccc444444bb44bbbfbb6f6666666666666666666666666f666f66666666666666666fff666bffffffffffffffffffffff
        44b6b4b4b4b6b4444b4bcccccccccccccccc44bcbbbbbcccc4b4cccbbbbcbbcccc4444446644444fbb6f6bbb666666666666666666666f66ff66666666666666666fff6bbfffffffffffffffffffffff
        444444b4444444444464cbbbbbbcbbbbbbcb444ccbbbbccc44f44ecbbcbbbbbbcc444444b444464f44ffbbbbbb666666666ffff666666f66f6666b666666666666bbff646fffffffffffffffffffffff
        4444446444444444446bccbccbbccbbbccc4ff4ccbccbcc444ff44ccbcbbbbbbcc4444444444446f44ff46bbbb66666666bfbbfff6666f6f6666666666666666b664ff44ffffffffffffffffffffffff
        4444b66b4444446664644ccbbbbbbbbccc4ff46ccbbbbcc444444bdbbccbbcbbccff44464444444f44f44466bb4b66b66b6fb4bff6bbbff66666666666666666b444ff4fffffffffffffffffffffffff
        4444466b44444466644444cccccccccccddddbbccbbbbcc44444dfdbbccbbcbbccffff464464644f44f4b4bbbbbbb666b4ff444fff44ff66bb6666666ff66b6bb4bfffffffffffffffffffffffffffff
        4444446644444444464464cccccccccccddbbbbccbbbbcc44bb4dfdbbccbbbbbcc44f4664444644fff4444b4b6666666bff646b4ff4ff6b44bb666666f666b44b64fffffffffffffffffffffffffffff
        4444444444444f44444466ddbbbbbbbbcbbccccccbbbbbcd44ddffdbbccbbbbbcc44444dd44db44fff444444bb6b66664ff44444fffffddbbb444b6b6fb6bbdbdb3ffffffffffffffffffffffffffffc
        4444464444444f444d4444dbbbccbbbbcbcccccccccbbccd3ddd4ffbbccccccbccddddd4dd3443fff34444bb6bd4d966444444ddffff463d4bd4dd6dff6666dfb4ffffffffffffffffffffffffffffcc
        4444464444444ff44ff4b4dccbccbbcccbcc44ccbbbbbbccdccccccccccbcbbbccddddd4ddd4ddfffbdddd4dd3ddbddddbd446ddffff444d44bdddddff4669dfddffffffffffffffffffffffffffffcc
        4444446444444ffddfd344dbcbbbbbcbbbcc4cccbbccbbcbbcccccccccbbbcbcccdd434ddddffdffdddddfddddd3dddddbddddddffff46d444d4ddddffd9dddfdfffffffffffffffffffffffffffffcc
        44444444444444f3bf44ffdbbbbbcbbbbbbccbbbcbccbbcbbbbcbbbcbbccccccccdddddddddfffffdddddffdddddddddddd444ddffffddddb4ddddddffd66ddfdffffffffffffffffffffffffffffccc
        44444444ddd444ff4f33ffcbbbbbccbbccbccbbbcbbbbbcbbcccbccccbccbbbbccdddd44ddd4fffdd4dddffd4dddddddddddddddffffddd44b4dddddffdddddffffffffffffffffffffffffffffffccc
        44444444dddddddfdf44f4bbccbbbbbbccbbbbbbbbbbbbbbbbccbbbcbbbbbbcbccd4ddddddddfffd4dddddffddddddddddddd6bdfffffdd44444dd4ddfdddddffffffffffffffffffffffffffffffccc
        44444444ddddddd4ff4ff4bbbbbbbcccbbbbbbbbccbbcccbbbbbbbbbcccbbccbccdd4dddddddfffddddddddfddd4ddddddddddddfffffdd44b4ddddddffdddffffffffffffffffffffffffffffffcccc
        6444444ddd3dd44dff6ff4bbbcbbcccccbbcccbbccbbccbbbcccbbbcccccbccbccddfdddddddfffdddd4dddffdffddddddddddddfffffddddddddddddffddfffffffffffffffffffffffffffffffcccc
        4344ddddddddd4ddff4fddcbbcbbccbccbbbcbbbbbbbbbbbbcccbccccbccbbbbccdfffddddddfffddddddddffdfdddddddffddddfffffdddddddddddffffffffffffffffffffffffffffffffffffcccc
        4444ddddb4ddddddfddfd4ccbcbbcccccbbbbbbbbbbbcccbbbbbbcccccccbccbccdffdddddddffffddddddddfffddddd4dffddddfffffddddddddfdfffffffffffffffffffffffffffffffffffffcccc
        4444deedebd4434efffdd4ccbbbbcccccbbbcccccbccccccbbbbbbbcccccbbbcccdffdddddddffffddddddddfffdddddddfdddddfffffddddfdddfdffffffffffffffffffffffffffffffffffffccccc
        4444befeebe4d4beff4444ccbcbbcccccbbccbbbbcccbcbccbbbbbbcccccbbccccddfffdddddffffdddddddddffddddddffdddddfffffdddffdddffffffffffffffffffffffffffffffffffffffccccc
        444eeeefeeeed4e4ff4444ccccbbcccccbbbbbbbccbcbcbcccbccbbcccccbcbbcc44dffdddddffffdddd44dddffddddddffdddddfffffdddffdddfffffffffffffffffffffffffffffffffffffdccccc
        fffeeffffeeeeeffffeffeccbbbbcccccbbbccbcccbcbcbccccccbbcccccbccbccdddffddddfffffddddd4dddfffdddddffdddddfffffdddffdfffffffffffffffffffffffffffffffffffffffdccccf
        effeffedeeffffffffffffccbccbcccccbbbbbbcccbcbcbcbccbcbbbccccbccbccdddffddd4fffffdddddddddfffdddbdffd4dddffffffddffffffffffffffffffffffffffffffffffffffffffdccccc
        beffffedffffffffffffffccbccbbbbbbcccbbccbcbcbcbcbccbbbcbbbbbbbbbbcdddfdddddffffffdddddddbfffdddbcffddddfffffffdfffffffffffffffffffffffffffffffffffffffffffcccccc
        dfffffffffffffffffffffccbbbbbbbbbccbbbccbcbcbcbcbccbbbccccbbbbbbccdddffdddffffffffdddd4dbffffddddffdddffffffffffffffffffffffffffffffffffffffffffffffffffffcccccc
        ffffffffffffffffffffffccbbbbbccbbbbbbbccbcbcbcbcbccbbbbbccbbcbbcccffdffdffffffffffffddccdffffdbddffd4fffffffffffffffffffffffffffffffffffffffffffffffffffffbbfccc
        efffffffffffffffffffffccbcbbcccbbbbbbcccbcbcbcbcbcccbbbbbbbbccbcccfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccdbbbbbbbc
        ffffffffffffffffffffffccbccbccbbbbbcbcccbcbcbcbcbcccbbbbbcccbccbbccfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcfcbcbbbbbbb
        ffffffffffffffffffffffccccbbbbbbbbccccccbcbcbcbcbcccbccbbbccbbcbbcccffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcddbbcccbbbccc
        ffffffffffffffffffffffccccbbbbbcbbcbbcccbcbcbcbcbcccbbbbbbbbbbbbbcccfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccbcbbbbccccbbccc
        fffffffffffffffffffffcccccbbbbbcccbbbcccbcbcbcbcbcccbbbbcccbbbbccccccffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffdbccccbbbbccccbcccc
        ffffffffffffffffffffffccccbbccbbccbbbcccbcbcbcbcbcccbccbcccbbcccbcccccccfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccbbcccbbbbbcccbbccc
        fffffffffffffffffffffbccbbccbbbbbbbbbcccbcbcbcbcbccccccbbbbbbbbbbcccbcccccfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccfccbbbbbccccbbccbbbcc
        fffffffffffffffffffffbcbbbcbbbbbbbbbbcccbcbcbcbcbcccbcbbbbbbbbbbbccccccbccffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccbbcccccbbbbbbccbbccbbccc
        ffffffffffffffffffffccbbbbbccbcbbbccbcccbcbcbcbcbccccccbbbcccbbbbcccccbbbcfcbcccffffffffffffffffffffffffffffffffffffffffffffffffffffffcdbbcccccbbbbbbcccccbbbccc
        fffffffffcfffffffffccccccbbccbccbcccbcccbcbcbcbcbcccbcbbbcccbbbbbcccccccbbcccccbcfffcccffffffffffffffffffffffffffffffffffffffffffffffcdcbbbcccbbbbbbbbcccbbbbbcc
        ddcccffffffffffffcccccbcccbbcbbbbbbbbcccbcbcbcbcbcccbbbbbbbbbbbbbcccccccbbcccccccccccbbcfcffffffffffffffffffffffffffffffffffffffffffcdbbbbbcccbbbbbbccbccccbbbbc
        bdddfcbffffffffcccccccbbbcccbbbbbbccbcccbcbcbcbcbcccbbbbbbbbbbbccccccccccbcbbcccccccbbbfcbfcffffffffffffffffffffffffffffffffffffffffcdbbbcccccbbbbbbcbcccccbbbbc
        bbbddbbcffffccccccccccbbcbbcccbbbccbbcccbcbcbcbcbcccbbcbbbbbbbbccccccccccccccccccccccccccbbbbcffffffffffffffffffffffffffffffffffffffcbbbcbccccbbbbbccbccccccbbbc
        bbbbdbbbbcccccccbccbcccccbbbbbbbbcbcccccbcbcbcbcbcccbbcbbbbbbccccccccccccccccccccccccccccccccccffffffffffffffffffffffffffffffffffffffcbccbccccbbbbccbbcccbbccccc
        bbbbccccccccccbbbccccccccccccccccccccbbbbbbbbbbbbcccbbcbbbcccccccccbcccccccccccccccccccccccbbcbccbccccfffffffffffffffffffffffffffccffbbcbbcccccbbbccbccccbbbccbc
        bbbbbbbbccccccbbcccccbcccccccccccccbbcccccccccccbccccbbcbbccccccccccccccbcbcccccccccccccbbbbbbbccccbbbbbfccccccffffffffffffffffcfccccbbbbbbbcccbbccbbccbbbbbbccc
        bbbccccccbcccccccccbbbbbcccccccccccbbccccccccccccccccccccccccccccccccccccbcccccccccccccbccbbbbbbbccccbcbbbbbbbcccccffffffffcfcccfccccccbcccccccbccbbbbcbbbbbcccb
        bbccccccbbbbbcccccbbccbbbcccccccbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccbbcccccbccbbbbbbbdbbbcfcccffcbbbbbbccccccbbcccccbbbbbbbccbbbbcccbb
        ccbddddbbbbbbbcccccbcccccccbccbcbcccccccccccccccbcccccccccbbcccccccccbccccccccccccccccccccbbbccccccbbbcccccccbdbbbbcccccccbbbbbbbbbcccbbbbbbbbbbbbbbccbbbbbbbbbb
        ddbbbbccbbbbbbbbbbcccbbcccccccccbcccccccccccccccbcccccccccbccccccccccccccccccccccccccccccccccccccbbbbbbbcccccbbbcccccccbccccbbbbbbcccccbbbbbbbbbbbbbbcccbbbbbbbb
        cbbbbbbbbbbbbbbbbbbcccbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccbcccbccccccccccccccbbbbbbcccccccccbbbbbbbbccbbbbbbccccccccccbbbbbbbbbbcccccbbbbb
        cbbbccccccccccccbbbbbcbcccccbbccccccccccccbbbbbccccccccccccccccccccccccccccccbbcccbccccccccccccccccbbbbbcccccbbbbbbbbbbbbbbbccccbbbcccccccccccbbbbbbbcccccccbbbb
        bbbbccccccccbbbbbbbbbbbccbbbbbbbbccccccccbbbcccccbcccccccccccccbbccccccccccccccccccccccccccbcccccccbbbbbbbbbbbbbbbbbbbbbbbcccccccbbbbbbbbbcccccbbbbbccccccccbbcc
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccbbbbbbbccccccccccccbbccccccccccccccccccccccbbbbbbbbbccccbbbccbbbbbbbbbccccccbbbbbbbbbbbbbbbbcbbbbbcccbcc
        bbbbbbcccccccbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccbcccccccccbbcccbcccccccccccbccccccbcccccccccccbbbbbbbbbbccccccccbbbbbbbbbbbbcccbbccccccbc
        bbbccbbbccccccccccbbbbbbbccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbcccccbccccbbbbbcccccccbbccccccbbbbbbbbccccccccbccccccbbbbbbbbbbbccbbcccbbbbc
        bbbcdddddbbbbcccccccccccccbbbbbccccbbcbccccccccccccbcccccccccccccccccccccbcbbbbbbbcccccccccccccccccbbbbbbcccccbbbbbbbbbbcccccccccccccccccccbbbbbbbbbbbbbbbbbbbbb
        bbbdcbbbbbbbbbbbbbbbbccccbbccccccccccccccccccccccccccccccbbbbbbcccbcccccccccccccbcccccccccccccccccbbbbbbbbcbbbbbbbbcccccccbcccccccccbbccccccccbbbbbbbbbbbbbbbbbb
        bdbbbbbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbccccccccbbbbbbccccccbbbbbbbccccbbbbbbbbbbbbbbbbb
        cddbccccbbbbbbbbbbbbbbcccccccccccccbbbbbccccccccccbcccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbccccccbbcccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        cdcccbcccbbbbbbbbbbbbbbcccccccbbbbbbcccccccccccccccbbbbbbbbbccccccccccccccccccccccccccccccbbbbbbcccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        dcbbbbbbbbbbbbbbbbbbccccccbbbbbcccccccccccccccccccccccccccccccccccccbbccccccccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        dbbbbbbbbbbbccccccccccccccbbbbcccccccbbccccccccccbccccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbccccccbbbbbbbccccccbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbcccbbcbbbbbbbbccccccbbccccbbccccccccccccccccccccccccccccccccccbbcccccbcccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccbcccccccccccccccccccccccccccc
        bbbbbbbccbbbbbbbbbbbbbbbbbbbbcccbbbccccbbbbbbbccccccccccccbbbbbbbbbbbbbccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccbccccccccccbbbccccccccccccccc
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccbbbccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccbbbbccbbbbbbbbbbbbb
        bbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccccccccccccccccccccccccccbbbbbccccbbbbbbbbbbbbbbbbbbccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcbbbbbbbbccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccccccbbbbbbbbbbbbbbbcccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccccccbbbbbbbbbbbbbbbbbbbbbcccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbcccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccbbbbbbbbbbbbccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccc
        ccccccccccccbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbccccccccbbbbbbbcbbbbbbbbbcccbbbbbbbbcbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccc
        cccccccccccccccccccccbdddddccccccccccbbbbbbbbbccccccccbbbcccccccccbbbbbbbbbbccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccbccc
        cccccccccbbbbbcccccccccccccccccccccbbbbbbbcccccccbbcccccccccccbbbbbbcccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccbccccc
        ccccccccccccbbccccccccccccbbbbbbbbbbbbbccccccbbbbbccccccbbbbbbbbbcbccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbccccc
        bcccccccccccccccccccccccbbbbbbbbbbbccccccbbbbbbbbbbbbbbbbbbbbbbbbcccccbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccbbbcccccccbbbbbcccbbbbbbbbbbbbbbbbbbbbbbbcccccccccc
        bccccccccccccccccbbbbbbbbbbbbbbbbeccccbbdbbbbbbbbbbbbbbbbbbbbbbbbbbccccccbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccccccccccccccccccccccbbbbbbcccccccbbcccccccccccccbbbbb
        cccccccccccbbbbbbbbbbbbbbbbbbbbbbeeccbbd4bddbbdbbb3b444ddd444bbb344bbddbbcb44bbb44bb3444b444444b4be44ecccccccccccccccccccccccccccccccccccccccccccccbbbbbbbbbbbbb
        bddddcbbbbbbbb444b4bbb44bb4b4bb4444dd44d44ddb4d3bddddddddd444ddddd44ddddddb33dd4444ddd44344444444e4e44ecbceeeccccbcccccccccccccccccccccbbccccccccccccccccbbbbbbb
        ddbbdd44b44b444444b444b444443444dddddddd4ddddddddddddddd4dddddddbdddddddddddddd44d44dddddd44dddddbd4dd3dd34b3bbdddccccccbbccccccccccccbbbbbbbbbbbbbbcccccbbbbbbb
        bbeee4b44444444dd4d33ddddddddde4dddddddddddddddddddddddddddddddd4d4ddd4dddddddddddd44ddddddddddddddddddddddd3dddbbbdbbdddbbbbbbcbcccbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        b4b43dd44db4ddddd4d44dddddddddbd4ddddddddddddddddddddddddd4ddddddd4dddddddddddddddd44ddddddddddddddddddddd4ddddd44dddddddddbdbddddbdbbddddbbbbbbbbbbbbbbbbbccbbb
        dddd3ddddd4ddddd44dddd4dddddddddddddddddddddddddddddddddddd3dddddd4ddddddddddddddddddddddddddddddddddddddddddddddd4dddddddddddddddddd334db4d3dd4bbd44b3ddbbcbbbb
        d4dddbddddddddddd4dddd4ddddddddddddddd3dddddddddd444ddddddd4dddddddddddddddddddddddddddddddd4ddddddddddddddddddddd4ddddddddddddddddddddd3bd4ddd4dddd4444444ddddd
        ddddddddddddddddd4ddddddddddddddddddd4ddddddddddddd4ddddddddddddddddddddddddddddddddddddd4dddddddddddddddddd4ddddddddddd4ddddddddddddddddddd4d44ddddd4dd44dddddd
        4ddddddd4d444dd4dd4ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd4ddddddddddddddddddddddddddddddd4ddddddddddddddddddddddddddddd4ddddddddd
        dddddddddd444ddddd3ddddddddddddd4ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd44dddddddddddddddddddddddddddddddddd4ddddddddd
        `)
    tiles.setCurrentTilemap(tilemap`level17`)
    tiles.placeOnTile(mySprite, tiles.getTileLocation(4, 14))
    tiles.placeOnTile(mySprite2, tiles.getTileLocation(4, 14))
    tiles.placeOnTile(mySprite3, tiles.getTileLocation(4, 14))
    tiles.placeOnTile(mySprite4, tiles.getTileLocation(4, 14))
    game.showLongText("Level 2: Defending Against The Kulfi", DialogLayout.Bottom)
    mySprite6 = sprites.create(assets.image`myImage7`, SpriteKind.kulfi)
    scaling.scaleToPixels(mySprite6, 128, ScaleDirection.Uniformly, ScaleAnchor.Middle)
    tiles.placeOnRandomTile(mySprite6, assets.tile`myTile10`)
    mySprite6.x += -48
    mySprite6.y += -56
    statusbar = statusbars.create(20, 4, StatusBarKind.KulfiHealth)
    // U KNOW WHAT 2 DO
    statusbar.value = 5
    statusbar.attachToSprite(mySprite6)
    effects.blizzard.startScreenEffect()
    if (level1no3) {
    	
    } else if (level3) {
    	
    } else {
    	
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    cameraman.follow(mySprite)
    left = true
    right = false
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.kulfi, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    statusbar.value += -1
})
controller.player3.onButtonEvent(ControllerButton.Right, ControllerButtonEvent.Pressed, function () {
    cameraman.follow(mySprite3)
    right = true
    left = false
})
function start_game () {
    game.showLongText("LET'S BEGIN!", DialogLayout.Full)
    game.showLongText("CONTROLS:\\nArrow Keys/WASD/D-PAD = Movement\\n(A)/Spacebar/'Z' key (Pressed) = Jump\\n(A)/Spacebar/'Z' key (Held) = Levitate\\n(B)/'Enter' key/'X' key (Pressed) = Attack\\n(B)/'Enter' key/'X' key (Held) = Run", DialogLayout.Full)
    scroller.scrollBackgroundWithSpeed(0, 0)
    scroller.setBackgroundScrollOffset(0, 0)
    cameraman = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.camera)
    scene.cameraFollowSprite(cameraman)
    sprites.destroy(Harilogo)
    sprites.destroy(gggggfghhfncn)
    runharianimations()
    rundonanimations()
    runharmonyanimations()
    runappearanimations()
    level1 = true
    game.showLongText("Level 1: Journey To Wart Hog's", DialogLayout.Center)
    scene.setBackgroundImage(img`
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
        9999999999999999999999111199999999999999999999999999999999999999999999999999999999999999999999999999999911119999999999999999999999999999999999999999999999999999
        9999999999999999999991111119999999999999999999999999999999999999999999999999999999999999999999999999999111111999999999999999999999999999999999999999999999999999
        9999999999999999999991111119911999999999999999999999999999999999999999999999999999999999999999999999999111111991199999999999999999999999999999999999999999999999
        9999999999999999991111111119111119999999999999999999999999999999999999999999999999999999999999999999111111111911111999999999999999999999999999999999999999999999
        9999999999999999911111111111111119999999999999999999999999999999999999999999999999999999999999999991111111111111111999999999999999999999999999999999999999999999
        9999999999999999111111111111111111199999999999999999999999999999999999999999999999999999999999999911111111111111111119999999999999999999999999999999999999999999
        9999999999999999111111111111111111119999999999999999999999999999999999999999999999999999999999999911111111111111111111999999999999999999999999999999999999999999
        9999999999999999911111111111111111119991199999999999999999999999999999999999999999999999999999999991111111111111111111999119999999999999999999999999999999999999
        9999999999999111191111111111111111119911111999999999999999999999999999999999999999999999999999911119111111111111111111991111199999999999999999999999999999999999
        9999999999991111119111111111111111199911111999999999999999999999999999999999999999999999999999111111911111111111111119991111199999999999999999999999999999999999
        9999999999991111111111111111111111911111111199999999999999999999999999999999999999999999999999111111111111111111111191111111119999999999999999999999999999999999
        9999999999991111111111111111111111111111111199999999999999999999999999999999999999999999999999111111111111111111111111111111119999999999999999999999999999999999
        9999999999999111111111111111111111111111111199999999999999999999999999999999999999999999999999911111111111111111111111111111119999999999999999999999999999999999
        9911199991111911111111111111111111111111111991199999999999991111999999999999999999991119999111191111111111111111111111111111199119999999999999111199999999999999
        9111119911111111111111111111111111111111111911119999999999911111199999999999999999911111991111111111111111111111111111111111191111999999999991111119999999999999
        9111119111111111111111111111111111111111111911119999999999911111191119999999999999911111911111111111111111111111111111111111191111999999999991111119111999999999
        9911111111111111111111111111111111111111111111119999999999999111111111999999999999991111111111111111111111111111111111111111111111999999999999911111111199999999
        9111111111111111111111111111111111111111111111199999999911119111111111999999999999911111111111111111111111111111111111111111111119999999991111911111111199999999
        1111111111111111111111111111111111111111111111119999999111111111111119999999999199111111111dd1111111111111111111111111111111111111999999911111111111111999999999
        1111111111111111111111111111111111111111111111111911199111111111111111111999999ddd111111111ddd111111111111111111111111111111111111191119911111111111111111199999
        1111111111111111111111111111111111111111111111111111111111111111111111111199991ddd111111111ddd111111111111111111111111111111111111111111111111111111111111119999
        11111111111111111111111111111111111111111111111111111111111111111111111111999ddddddd111111ddddd11111111111111111111111111111111111111111111111111111111111119999
        11111111111111111111111111111111111111111ddddddddd111111111111111111111111111ddddddd111111ddddd111111111111111111111111111111111111111111dddddddddd1111111111111
        11111111111111111111111111111111111111111ddddddddd111111111111111111111111111ddddddd111111ddddd111111111111111111111111111111111111111111dddddddddd1111111111111
        1111111111111111111ddd1111111111111111111d11dddddd111111111111111111111111111d11dddd11111ddddddd11111111111111111111dd1111111111111111111dd1d1ddddd1111111111111
        111111111111111111ddddd111111111111111111ddddddd1d111111111111111111111111111ddddddd11111ddddddd1111111111111111111dddd111111111111111111dddddd11dd1111111111111
        11111111111111111dddddd111111111111111111ddddddddd1111111111d11111111ddddd111d1ddddd11111ddddddd11111111111111111dddddd111111111111111111dddddddddd1111111111111
        11111111111111111ddd1d111111d111111111111ddddddddd111111111dd11111111ddddd111ddddddd11111ddddddd11111111111111111ddd1d111111dd11111111111dddd1ddddd11111111dd111
        11111111111111111dddddd11111d111111111111ddddddd1d111111111dd11111111ddddd111ddddddd11111ddddddd11111111111111111dddddd11111dd11111111111ddddddd1dd11111111dd111
        11111111ddd111111dd11d11111ddd11111111111ddddddddd11dddddd1dd11111111ddddd111ddddddd11111ddddddd111111111dd111111ddd1d11111ddd11111111111dddddddddd1ddddddddd111
        d1dd1111ddddddddddd1ddd111ddddd1111111111ddddddd1d11d11ddd1dd111111111dd1dd11ddddddd111dddddddddd1dd1111ddddddddddddd1d1111dddd1111111111dddddd11dd1d11dddddd111
        dddd11111d1dd1ddddddddd111ddddd1111111111ddddddddd11dddd1d1dd11111111dddddd11dd1dddd111ddddddddddddd1111dd1ddd1dddddddd1111dddd1111111111dddddddddd1dddd1dddd111
        dd1d11111ddd1111ddddddd111ddddd1111111111ddddddddd11dddd1dddd11111111dddddd11ddddddd111ddddddddddd1d1111dddd1d11ddddddd1111dddd1111111111dddddddddd1dddd1dddd111
        dddd1111dddddddddddddddd11dddddd11dd1dd1ddddddddddd1d11dddddd11111111dddddd11ddddddd111ddddddddddddd1111dddddddddddddddd11dddddd111d11ddddddddddddd1d11dddddd111
        dd1d1111dddddddddddddddd11dddddd11ddddddddddddddddd1ddddddddd11d11d11dddddd11ddddddd111ddddddddddd1d1111dddddddddddddddd11dddddd111dddddddddddddddd1ddddddddd111
        ddddd1dd1d1ddddddddddddd11ddddddd1dddd11ddddddddddddd11bbddddddd1ddd11dd1dd11ddddddd111ddddddddddddddd1ddd1ddddddddddddd11ddddddd111d11ddddddbddddddd11bbbddd1dd
        ddddd1dddddddddddddddddddd1dddddd1dddddddddbbbdddddddddbbbdddddd1ddd1dddddd11ddddddd111ddddddddddddddd1dddddddddddddddddddddddddd1ddddddddddbbdddddddddbbbddd1dd
        ddddd1ddddddddddddddddddddddddddd1dddddddddbbbdddddddddbbbdddddddddddddddddddddddddd111ddddddddddddddd1dddddddddddddddddddddddddd1ddddddddddbbdddddddddbbbdddddd
        ddddd1ddddddddddddddddddddddddddd1dddddddbbbbbbbddddddbbbbbddddddddddddddddddddddddddd1ddddddddddddddd1dddddddddddddddddddddddddd1d1ddddddbbbbbbbdddddbbbbbddddd
        dddddbbbbbbbbbddddddddddddddddddd1dddddddbbbbbbbddddddbbbbbddddddddddddddddddddddddddd1ddddddddddddddbbbbbbbbbbdddddddddddddddddd1ddddddddbbbbbbbdddddbbbbbddddd
        dddddbbbbbbbbbddddddddddddddddddd1dddddddbbbbbbbddddddbbbbbddddddddddddddddddddddddddd1ddddddddddddddbbbbbbbbbbdddddddddddddddddd1ddddddddbbbbbbbdddddbbbbbddddd
        dddddbddbbbbbbddddddddddddddddddd1dddddddbddbbbbdddddbbbbbbbdd111dddddddddddddddbbdddd1ddddddddddddddbbdbdbbbbbdddddddddddddddddd1ddddddddbbbbbbbddddbbbbbbbb11d
        dddddbbbbbbbdbddddddddddddddddddd1dddddddbbbbbbbdddddbbbbbbbddd11ddddddddddddddbbbbddd1ddddddddddddddbbbbbbddbbdddddddddddddddddd1ddddddddbbbbbbbddddbbbbbbbbddd
        dddddbbbbbbbbbddddddddddbddddddddbbbbbdddbdbbbbbdddddbbbbbbbddddddddddd1dddddbbbbbbddd1ddddddddddddddbbbbbbbbbbdddddddddddddddddddbbbbddddbbbdbbbddddbbbbbbbbddd
        dddddbbbbbbbbbdddddddddbbddddddddbbbbbdddbbbbbbbdddddbbbbbbbdd1ddddddddddddddbbbdbddddddbbdddddddddddbbbbdbbbbbddddddddbbdddddddddbbbbddddbbbdbbbddddbbbbbbbbd1d
        dddddbbbbbbbdbdddddddddbbddddddddbbbbbdddbbbbbbbdddddbbbbbbbdd111ddddddddddddbbbbbbdddddbbdddddddddddbbbbbbbdbbddddddddbbddddddddbbbbbbdddbbbbbbbddddbbbbbbbb11d
        dddddbbbbbbbbbddbbbbbbdbbddddddddbbbbbdddbbbbbbbdddddbbbbbbbdddddddddbb1dddddbbbdbdddddbbbdddddddddddbbbbbbbbbbdbbbbbbbbbddddddddbbbbbbdddbbbdbbbddddbbbbbbbbddd
        dddddbbbbbbbdbddbddbbbdbbdddddddddbbdbbddbbbbbbbdddbbbbbbbbbbdbbddddbbbbbbbbbbbbbdbddddbbbbddddddddddbbbbbbddbbdbddbbbbbbddddddddbbbbbbbddbbbbbbbddbbbbbbbbbbbbb
        dddddbbbbbbbbbddbbbbdbdbbddddddddbbbbbbddbbdbbbbdddbbbbbbbbbbbbbddddbbdbbbdbbbbbbbbddddbbbbddddddddddbbbbbbbbbbdbbbbdbbbbddddddddbbbbbbbddbbbbdbbddbbbbbbbbbbbbb
        dddddbbbbbbbbbddbbbbdbbbbddddddddbbbbbbddbbbbbbbdddbbbbbbbbbbbdbddddbbbbdbddbbbbbbbddddbbbbddddddddddbbbbbbbbbbdbbbbdbbbbddddddddbbbbbbbddbbbbbbbddbbbbbbbbbbbbb
        dbbdbbbbbbbbbbbdbddbbbbbbddddddddbbbbbbddbbbbbbbdddbbbbbbbbbbbbbddddbbbbbbbbbbbbbbbbddbbbbbbdddbddbbbbbbbbbbbbbdbddbbbbbbddddddddbbbbbbbddbbbbbbbddbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbdbbbbbbbbbddbddbddbbbbbbddbbbbbbbdddbbbbbbbbbbbdbddddbbbbbbbbbbbbbbbbddbbbbbbdddbbbbbbbbbbbbbbbbdbbbbbbbbbdddddbddbbbbbbbddbbbbbbbddbbbbbbbbbbbbb
        bbddbbbbbbbbbbbbbddddbbbbbbbdbbbddbbdbbddbbbbbbbdddbbbbbbbbbbbbbbbdbbbdbbbbbbbbbbbbbddbbbbbbbdddbddbbbbbbbbbbbbbbddbdbbbbdbbdbbbdbbbbbbbddbbbbbbbddbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbdbbbbbbddbbbbbbbdddbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbdbbbbbbbbbbbddbbbbdbbddbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbdbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbddbdbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbddbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbdddbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbddbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbdbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
        bbbbbbbbbbbbbbbbb7bbbbbbbbbbbbbbbb7bbbbbbbbbbbbbbbbbbbbbb7bbbbbbbbbbbbbbbb7bbbbbbbbbbbbbbbbbbbbbb7bbbbbbbbbbbbbbbb7bbbbbbbbbbbbbbbbbbbbbb7bbbbbbbbbbbbbbbb7bbbbb
        bbbbbb7bbb77bbbbb77bbbb7bbb7bbbb7b77bbb7bbbbbb7bbb77bbbbb77bbbb7bbb7bbbb7b77bbb7bbbbbb7bbb77bbbbb77bbbb7bbb7bbbb7b77bbb7bbbbbb7bbb77bbbbb77bbbb7bbb7bbbb7b77bbb7
        bb7bbb77b77bb7bbb77bbb77bbb77bbb7bb77b77bb7bbb77b77bb7bbb77bbb77bbb77bbb7bb77b77bb7bbb77b77bb7bbb77bbb77bbb77bbb7bb77b77bb7bbb77b77bb7bbb77bbb77bbb77bbb7bb77b77
        bb77bb77b77bb77bbb77b77bbbb77b7b77b7777bbb77bb77b77bb77bbb77b77bbbb77b7b77b7777bbb77bb77b77bb77bbb77b77bbbb77b7b77b7777bbb77bb77b77bb77bbb77b77bbbb77b7b77b7777b
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        7777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777
        `)
    tiles.setCurrentTilemap(tilemap`level12`)
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile30`)
    tiles.placeOnRandomTile(mySprite2, assets.tile`myTile30`)
    tiles.placeOnRandomTile(mySprite3, assets.tile`myTile30`)
    tiles.placeOnRandomTile(mySprite4, assets.tile`myTile30`)
    tiles.placeOnRandomTile(cameraman, assets.tile`myTile30`)
    sprites.destroyAllSpritesOfKind(SpriteKind.fallerchandelier)
    mySprite.setStayInScreen(false)
    mySprite2.setStayInScreen(false)
    mySprite3.setStayInScreen(false)
    mySprite4.setStayInScreen(false)
    for (let value of tiles.getTilesByType(assets.tile`myTile44`)) {
        mySprite7 = sprites.create(assets.image`British man`, SpriteKind.britishman)
        tiles.placeOnTile(mySprite7, value)
        mySprite7.follow(mySprite, 50)
    }
    info.setLife(5)
    info.player2.setLife(5)
    info.player3.setLife(5)
    info.player4.setLife(5)
    mySprite.setImage(assets.image`Hari`)
    mySprite2.setImage(assets.image`Don`)
    mySprite3.setImage(assets.image`Harmony`)
    mySprite4.setImage(assets.image`Appear`)
    mySprite.ay = 400
    mySprite2.ay = 400
    mySprite3.ay = 400
}
controller.player3.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Released, function () {
    _3running = false
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    cameraman.follow(mySprite)
    right = true
    left = false
})
controller.player2.onButtonEvent(ControllerButton.Right, ControllerButtonEvent.Pressed, function () {
    cameraman.follow(mySprite2)
    right = true
    left = false
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.cat, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.changeLifeBy(-1)
    } else {
    	
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.changeLifeBy(-1)
    } else {
    	
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.changeLifeBy(-1)
    } else {
    	
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.changeLifeBy(-1)
    } else {
    	
    }
    tiles.placeOnTile(otherSprite, Willway.tilemapLocation())
})
info.player3.onLifeZero(function () {
    mySprite3.setFlag(SpriteFlag.Ghost, true)
    animation.runImageAnimation(
    mySprite3,
    assets.animation`myAnim29`,
    50,
    true
    )
    animation.runMovementAnimation(
    mySprite3,
    animation.animationPresets(animation.flyToCenter),
    2000,
    false
    )
    scene.cameraShake(8, 2000)
    timer.background(function () {
        pause(2000)
        sprites.destroy(mySprite3, effects.disintegrate, 2000)
    })
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.kulfi, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.setLife(0)
    } else {
    	
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.setLife(0)
    } else {
    	
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.setLife(0)
    } else {
    	
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.setLife(0)
    } else {
    	
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile47`, function (sprite, location) {
    level1 = false
    level1no2 = true
    sprites.destroyAllSpritesOfKind(SpriteKind.britishman)
    sprites.destroyAllSpritesOfKind(SpriteKind.bus)
    scene.setBackgroundImage(img`
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        ................................................................................................................................................................
        `)
    scene.setBackgroundColor(15)
    tiles.setCurrentTilemap(tilemap`level11`)
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile30`)
    tiles.placeOnRandomTile(mySprite2, assets.tile`myTile30`)
    tiles.placeOnRandomTile(mySprite3, assets.tile`myTile30`)
    tiles.placeOnRandomTile(mySprite4, assets.tile`myTile30`)
    tiles.placeOnRandomTile(cameraman, assets.tile`myTile30`)
    mySprite5 = sprites.create(img`
        eeeeee.......ee.......5555........
        eeeeee......55e.......ffff........
        eeeeee22225.55.........ff.........
        2222222222522222......ffff........
        ..55522222522222522522ccc2222.....
        ..52522222522222522522cc2cccc2....
        ..5252fffffffffffffffffffccccf....
        2555522222522222522522ccfccccf....
        25ff522222522222522522ccfccccf....
        25555ffffffffffffffffffffffff.....
        2222f22222222222222222222ff5ff....
        ffff2fff222fff222fff222fffff5ff...
        2222f.c.f2f.c.f2f.c.f2f.c.f522522.
        cc..fcfcfffcfcfffcfcfffcfcf2522522
        bb..f.c.f.f.c.f.f.c.f.f.c.f.......
        cc...fff...fff...fff..bfff........
        `, SpriteKind.train)
    tiles.placeOnRandomTile(mySprite5, assets.tile`myTile63`)
    mySprite5.x += 26
    mySprite5.y += 32
})
statusbars.onZero(StatusBarKind.KulfiHealth, function (status) {
    Willway = sprites.create(assets.image`Will`, SpriteKind.Will)
    tiles.placeOnTile(Willway, mySprite6.tilemapLocation())
    sprites.destroy(mySprite6)
    level2 = false
    level3 = true
    will_fight = true
    game.showLongText("LEVEL 3: BATTLE AGAINST WILL", DialogLayout.Bottom)
    statusbar2 = statusbars.create(20, 4, StatusBarKind.WillHealth)
    statusbar2.value = 80
    statusbar2.attachToSprite(Willway)
})
function runappearanimations () {
    characterAnimations.loopFrames(
    mySprite4,
    assets.animation`myAnim41`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    mySprite4,
    assets.animation`myAnim42`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    mySprite4,
    assets.animation`myAnim43`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    mySprite4,
    assets.animation`myAnim44`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    mySprite4,
    assets.animation`myAnim45`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.MovingDown)
    )
    characterAnimations.loopFrames(
    mySprite4,
    assets.animation`myAnim46`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.MovingDown)
    )
}
controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Released, function () {
    _2running = false
})
controller.player4.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (mySprite4.isHittingTile(CollisionDirection.Bottom)) {
        mySprite4.vy = -150
        _4doublejump = true
    } else {
        if (controller.player4.isPressed(ControllerButton.A) && _4doublejump) {
            mySprite4.vy = -150
            scene.cameraShake(4, 500)
            mySprite4.startEffect(effects.fire)
            animation.runImageAnimation(
            mySprite4,
            assets.animation`myAnim47`,
            50,
            false
            )
            _4doublejump = false
        }
    }
})
info.onLifeZero(function () {
    mySprite.setFlag(SpriteFlag.Ghost, true)
    animation.runImageAnimation(
    mySprite,
    assets.animation`myAnim7`,
    50,
    true
    )
    animation.runMovementAnimation(
    mySprite,
    animation.animationPresets(animation.flyToCenter),
    2000,
    false
    )
    scene.cameraShake(8, 2000)
    timer.background(function () {
        pause(2000)
        sprites.destroy(mySprite, effects.disintegrate, 2000)
    })
})
controller.player2.onButtonEvent(ControllerButton.Left, ControllerButtonEvent.Pressed, function () {
    cameraman.follow(mySprite2)
    right = false
    left = true
})
controller.A.onEvent(ControllerButtonEvent.Repeated, function () {
    mySprite.vy = -50
})
scene.onOverlapTile(SpriteKind.train, assets.tile`myTile60`, function (sprite, location) {
    level1no2 = false
    level1no3 = true
    mySprite.setFlag(SpriteFlag.Invisible, false)
    mySprite2.setFlag(SpriteFlag.Invisible, false)
    mySprite3.setFlag(SpriteFlag.Invisible, false)
    mySprite4.setFlag(SpriteFlag.Invisible, false)
    mySprite5.vx = 0
    tiles.setCurrentTilemap(tilemap`level1`)
    scene.setBackgroundColor(9)
    scene.cameraFollowSprite(cameraman)
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile48`)
    tiles.placeOnRandomTile(mySprite2, assets.tile`myTile48`)
    tiles.placeOnRandomTile(mySprite3, assets.tile`myTile48`)
    tiles.placeOnRandomTile(mySprite4, assets.tile`myTile48`)
    tiles.placeOnRandomTile(mySprite5, assets.tile`myTile48`)
    tiles.placeOnRandomTile(cameraman, assets.tile`myTile48`)
    mySprite.y += -16
    mySprite2.y += -16
    mySprite3.y += -16
    mySprite4.y += -16
    mySprite5.y += -16
    cameraman.y += -16
})
controller.B.onEvent(ControllerButtonEvent.Released, function () {
    running = false
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.britishman, function (sprite, otherSprite) {
    otherSprite.setFlag(SpriteFlag.Ghost, true)
    sprites.destroy(sprite)
    otherSprite.sayText("BY JOVE!", 1000, true)
    pause(1000)
    otherSprite.sayText("BY JOVE!", 1000, false)
    sprites.destroy(otherSprite, effects.fire, 1000)
})
statusbars.onZero(StatusBarKind.WillHealth, function (status) {
    sprites.destroy(Willway, effects.fire, 1000)
    will_fight = false
    tiles.setWallAt(tiles.getTileLocation(20, 12), false)
    tiles.setWallAt(tiles.getTileLocation(20, 13), false)
    tiles.setWallAt(tiles.getTileLocation(20, 14), false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.bullet, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.changeLifeBy(-1)
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.changeLifeBy(-1)
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.changeLifeBy(-1)
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.changeLifeBy(-1)
    }
    sprites.destroy(otherSprite)
})
controller.player4.onButtonEvent(ControllerButton.Left, ControllerButtonEvent.Pressed, function () {
    cameraman.follow(mySprite4)
    right = false
    left = true
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.bus, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.changeLifeBy(-1)
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.changeLifeBy(-1)
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.changeLifeBy(-1)
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.changeLifeBy(-1)
    }
    sprite.x += -16
})
controller.player4.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Repeated, function () {
    mySprite4.vy = -50
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.explodingkulfi, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.changeLifeBy(-1)
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.changeLifeBy(-1)
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.changeLifeBy(-1)
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.changeLifeBy(-1)
    }
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.animal, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.changeLifeBy(-1)
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.changeLifeBy(-1)
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.changeLifeBy(-1)
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.changeLifeBy(-1)
    }
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.train, function (sprite, otherSprite) {
    if (level1no2) {
        mySprite.setFlag(SpriteFlag.Invisible, true)
        mySprite2.setFlag(SpriteFlag.Invisible, true)
        mySprite3.setFlag(SpriteFlag.Invisible, true)
        mySprite4.setFlag(SpriteFlag.Invisible, true)
        scene.cameraFollowSprite(mySprite5)
        mySprite5.vx = 25
        animation.runImageAnimation(
        mySprite5,
        assets.animation`myAnim56`,
        200,
        true
        )
    }
})
controller.player3.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (mySprite3.isHittingTile(CollisionDirection.Bottom)) {
        mySprite3.vy = -150
        _3doublejump = true
    } else {
        if (controller.player3.isPressed(ControllerButton.A) && _3doublejump) {
            mySprite3.vy = -150
            scene.cameraShake(4, 500)
            mySprite3.startEffect(effects.fire)
            animation.runImageAnimation(
            mySprite3,
            assets.animation`myAnim29`,
            50,
            false
            )
            _3doublejump = false
        }
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.elephant, function (sprite, otherSprite) {
    if (mySprite.overlapsWith(otherSprite)) {
        info.changeLifeBy(-1)
    }
    if (mySprite2.overlapsWith(otherSprite)) {
        info.player2.changeLifeBy(-1)
    }
    if (mySprite3.overlapsWith(otherSprite)) {
        info.player3.changeLifeBy(-1)
    }
    if (mySprite4.overlapsWith(otherSprite)) {
        info.player4.changeLifeBy(-1)
    }
    sprite.x += -16
})
info.player2.onLifeZero(function () {
    mySprite2.setFlag(SpriteFlag.Ghost, true)
    animation.runImageAnimation(
    mySprite2,
    assets.animation`myAnim18`,
    50,
    true
    )
    animation.runMovementAnimation(
    mySprite2,
    animation.animationPresets(animation.flyToCenter),
    2000,
    false
    )
    scene.cameraShake(8, 2000)
    timer.background(function () {
        pause(2000)
        sprites.destroy(mySprite2, effects.disintegrate, 2000)
    })
})
sprites.onDestroyed(SpriteKind.Player, function (sprite) {
    alldead += 1
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.britishman, function (sprite, otherSprite) {
    otherSprite.x += 16
    info.changeLifeBy(-1)
})
controller.player4.onButtonEvent(ControllerButton.Right, ControllerButtonEvent.Pressed, function () {
    cameraman.follow(mySprite4)
    right = true
    left = false
})
controller.player3.onButtonEvent(ControllerButton.Left, ControllerButtonEvent.Pressed, function () {
    cameraman.follow(mySprite3)
    right = false
    left = true
})
function runharmonyanimations () {
    characterAnimations.loopFrames(
    mySprite3,
    assets.animation`myAnim23`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    mySprite3,
    assets.animation`myAnim24`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    mySprite3,
    assets.animation`myAnim25`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    mySprite3,
    assets.animation`myAnim26`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    mySprite3,
    assets.animation`myAnim27`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.MovingDown)
    )
    characterAnimations.loopFrames(
    mySprite3,
    assets.animation`myAnim28`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.MovingDown)
    )
}
function runharianimations () {
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`myAnim1`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`myAnim2`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
    )
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`myAnim3`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`myAnim4`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.MovingUp)
    )
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`myAnim5`,
    200,
    characterAnimations.rule(Predicate.FacingLeft, Predicate.MovingDown)
    )
    characterAnimations.loopFrames(
    mySprite,
    assets.animation`myAnim6`,
    200,
    characterAnimations.rule(Predicate.FacingRight, Predicate.MovingDown)
    )
}
let mySprite8: Sprite = null
let projectile9: Sprite = null
let projectile8: Sprite = null
let dogorcat = 0
let projectile7: Sprite = null
let projectile5: Sprite = null
let mySprite10: Sprite = null
let catsndogs = false
let bags = false
let mySprite9: Sprite = null
let projectile6: Sprite = null
let willattack = 0
let alldead = 0
let _3doublejump = false
let _4doublejump = false
let will_fight = false
let level1no2 = false
let Willway: Sprite = null
let mySprite7: Sprite = null
let level1 = false
let cameraman: Sprite = null
let level3 = false
let statusbar: StatusBarSprite = null
let mySprite6: Sprite = null
let mySprite5: Sprite = null
let level2 = false
let level1no3 = false
let gggggfghhfncn: Sprite = null
let Harilogo: Sprite = null
let _2doublejump = false
let double_jump = false
let titlescreen = false
let projectile: Sprite = null
let COoldown = false
let running = false
let projectile4: Sprite = null
let cooldown4 = false
let _4running = false
let projectile2: Sprite = null
let cooldown2 = false
let _2running = false
let statusbar2: StatusBarSprite = null
let left = false
let projectile3: Sprite = null
let right = false
let cooldown3 = false
let _3running = false
let chandelier: Sprite = null
let mySprite14: Sprite = null
let mySprite13: Sprite = null
let mySprite12: Sprite = null
let mySprite11: Sprite = null
let mySprite4: Sprite = null
let mySprite3: Sprite = null
let mySprite2: Sprite = null
let mySprite: Sprite = null
let harimoveornah = false
let movingornah = false
let talkingamount = 0
let skippable = true
let house_level = true
let radlogo = sprites.create(img`
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff1111fffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111111fffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffff1ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff1111111ffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffff111ffffffffffffffffffffffffffffffffffffffffffffffffffffffff1111111ffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffff1111111fffffffffffffffffffffffffffffffffffffffffffffffffffff111111fffffff1ffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffff1111111111ffffffffffffffffffffffffffffffffffffffffffffffff1111111fffffff11ffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffff111f11111111ffffffffffffffffffffffffffffffffffffffffffff1111111fffffffff11ffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffff11ffff11111111ffffffffffffffffffffffffffffffffffffffff1111111fffffffffff111111ffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffff11ffffff111111111fffffffffffffffffffffffffffffffffff1111111fffffffffffff1111111fffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffff11111111fffffffffffffffffffffffffffffff1111111fff11ffffffffffff11111fffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffff11111111ffffffffffffffffffffffffffff111111f111111111111ffffff11111fffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffff111111111ffffffffffffffffffffffff111111111111111111111fffff11111fffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffff1111111111111111111ffffffffffffffffffff111111111111111111111111ffff1fffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffff11111111111111111111111fffffffffffffffff111111111111111111111111111fffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffff11111111111111111111111111ffffffffffff1111111f111111111ffff11111111fffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffff11fff111111111111111111111f1111111ffffffff1111111ff11111111ffffffff1111111ff11ffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffff11ff11111111fffffff1111111fff1111111ffff1111111fff1111111ff1111ffff1111111ff11ffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffff11f1111111fffffffffff111111ffff11111111111111ffff111111fff111111ffff111111ff11ffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffff11f111111ffff111fffff111111ffffff11111111111fffff111111ff1111111ffff111111ff11ffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffff111ffffff11111ffff11111ffff111111ffffffff1111111ffffff111111fff1111111ffff111111fffffff111ffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffff111fff1ff1111ffff111111ffff111111fffffffff111111ffffff111111fff111111fffff111111ff11fff111ffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffff111fffffffffffff111111ffff111111ffffffff1111111111fffff111ffff111111fffff1111111fffffff111ffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffff111ffffffffffff111111fff11111111fffffff1111111111111ffffffffff111111fffff1111111fffffff111ffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff111fff11fffffff111111f1111111111fffffff11111111111111fffffffff1111111ffff1111111ffff11fff111fffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff111fff11ffffff11111111111111111fffffff1111111111111111ffffffff111111fffff1111111ffff11fff111fffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff111fff11fffff1111111111111111fffffffff1111111111111111fffffff1111111ffff11111111ffff11fff111fffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff111ffffffffff111111111111111fffffffff111111111111111111ffffff1111111fff11111111ffffffffff111fffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff111ffffffffff111111111111ffffffffffff1111111111111111111fffff111111fff11111111fffffffffff111fffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff111fffffffff1111111111ffffffffffffff11111111111111111111fffff111111ff111111111fffffffffff111fffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffff111ffffffff111111111111fffffffffffff111111111111111111111fff111111ff111111111ffffffffffff111fffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff111ffffffff111111ff11111ffffffff111ff111111111111111111111fff1111111111111111ffffffffffffff111ffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff111fffffff1111111ff111111fffff11111f11111111111111111111111ff11111111111111ffffffffffffffff111ffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff111fffff11111111fff1111111ff1111111f1111111111f111111111111f11111111111111ffffffffff11fffff111ffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff111fffff11111111ffff11111111111111111111111111ff11111111111f1111111111111fffffffffff11fffff111ffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff111fff11ff11111ffffff111111111111f11111111111ffff1111111111111111111111fffffffffffffff11fff111ffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff111fff11ff1111ffffffff1111111111ff11111111111ffff1111111111111111111ffffffffffffffffff11fff111ffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff1111fff11ffffffffffffffff11111ffff11111111111ffffff11111111111111ffffffffffffffffffffff11fff1111fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff1111ffffffffffffffffffffffffffffff11111111111ffffff111111111111fffffffffffffffffffffffff1ffff111fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff111ffffffffffffffffffffffffffffff11111111111ffffffff11111111111ffffffffffffffffffffffffffffff111fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff111ffffffffffffffffffffffffffffff11111111111ffffffff111111111111fffffffffffffffffffffffff1fff111fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff111fff11ffffffffffffffffffffffff11111111111ffffffffff11111111111fffffffffffffffffffffffffffff111fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff111ff111fffffffffffffffffffffff111111111111ffffffffff111111111111fffffffffffffffffffffff11fff111fffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffff111fff11fffffffffffffffffffffff11111111111ffffffffffff111111111111ffffffffffffffffffffff11fff111fffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff1111fff11ffffffffffffffffffffff11111111111fffffffffffff111111111111ffffffffffffffffffffff11fff1111ffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff1111fff11fffffffffffffffffffff111111111111ffffffffffffff111111111111fffffffffffffffffff1111ffff111ffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff111ffff11fffffffffffffffffffff111111111111111111111111111111111111111ffffffffffffffffff1111ffff111ffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff111ffffffffffffffffffffffffff1111111111111111111111111111111111111111ffffffffffffffffffffffffff111ffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff111fffff11ffffffffffffffffff111111111111111111111111111111111111111111fffffffffffffffffffffffff111ffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff111fffff11ffffffffffffffffff111111111111111111111111111111111111111111ffffffffffffffffff11fffff111ffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffff111fffff11fffffffffffffffff11111111111111111111111111111111111111111111fffffffffffffffff11fffff111ffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff1111fffff11fffffffffffffffff111111111111111111111111111111111111111111111ffffffffffffffff11fffff1111fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff1111fff1111ffffffffffffffff1111111111111111111111111111111111111111111111ffffffffffffffff1111fff1111fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff1111fff1111ffffffffffffffff11111111111111111111111111111111111111111111111fffffffffffffff1111fff1111fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff111ffff11fffffffffffffffff1111111111111ffffffffff11fffffffffff111111111111ffffffffffffffff111ffff111fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff111ff11fffffffffffffffffff111111111111fffffffffffffffffffffffff111111111111ffffffffffffffffff11ff111fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff111ff11ffffffffffffffffff1111111111111fffffffffffffffffffffffff111111111111ffffffffffffffffff11ff111fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff111fffffffff11fffffffffff111111111111ffffffffffffffffffffffffff1111111111111ffffffffff11fffffffff111fffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffff111ffffff11111fffffffffff111111111111fffffffffffffffffffffffffff111111111111ffffffffff11111ffffff1111ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff1111ffffff11111111ffffffff11111111111ffffffffffffffffffffffffffff111111111111fffffffff111111ffffff1111ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff1111ffffff11111111111fffff11111111111fffffffffffffffffffffffffffff1111111111111fffff11111111ffffff1111ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff1111ffffff111111111111111f1111111111ffffffffffffffffffffffffffffff1111111111111f111111111111ffffff1111ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff11111111ff11f1111111111111111111111fffffffffffffffffffffffffffffffffff1111111111111111111f11ff1111f111ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff111f111111111111111111111111111111fffffffffffffffffffffffffffffffffffff111111111111111111111111111f111ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff111f1111111111111111111111111111111fffffffffffffffffffffffffffffffffff1111111111111111111111111111f111ffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff111fff1111111111111111111111111111111111ffffffffffffffffffffffffff111111111111111111111111111111fff111ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff1111ff111111111ffff111111111111111111111111fffffffffffffffffffff11111111111111111111111fff11111111ff111ffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff1111fff111f1fffffffffffffffff11fff1111111111111fffffffffffff1111111111111111f1fffffffffffff1f1111fff1111fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff1111f11111111111111111111111111111111111111111111111fff11111111111111111111111111111111111111111111f1111fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff1111f1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111f1111fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff111ffffffffffffffffffffff111111111111111111111111111111111111111111111111111111111ffffffffffffffffff1111fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffff11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111fffffffffffffffffffffffffffff
    fffffffffffffffffffffffffff111111111111111111fffffffffffffffffffffffffffff11111111111ffffffffffffffffffffffffffff11111111111111111fffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff1111111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff11ffffff11ffff11fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f11ff111ff111111fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f111f111f11111111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f1111111111111111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f11111111111ff111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f11111111111fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f11111111111ff111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f111111111111111111ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f11f1111f11111111111fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff111f11ff111f1111111f111fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffd1ffffffffffff11fff11ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    `, SpriteKind.logo)
scaling.scaleToPixels(radlogo, 51, ScaleDirection.Horizontally, ScaleAnchor.Middle)
scaling.scaleToPixels(radlogo, 28, ScaleDirection.Vertically, ScaleAnchor.Middle)
pause(2000)
sprites.destroy(radlogo)
tiles.setCurrentTilemap(tilemap`level13`)
mySprite = sprites.create(assets.image`Hari`, SpriteKind.Player)
mySprite2 = sprites.create(assets.image`Don`, SpriteKind.Player)
mySprite3 = sprites.create(assets.image`Harmony`, SpriteKind.Player)
mySprite4 = sprites.create(assets.image`Appear`, SpriteKind.Player)
mySprite2.ay = 400
mySprite3.ay = 400
mySprite4.ay = 400
mySprite2.setImage(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `)
mySprite3.setImage(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `)
mySprite4.setImage(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `)
runtitlescreen()
mySprite11 = sprites.create(assets.image`myImage11`, SpriteKind.nametag)
mySprite12 = sprites.create(assets.image`myImage18`, SpriteKind.nametag)
mySprite13 = sprites.create(assets.image`myImage23`, SpriteKind.nametag)
mySprite14 = sprites.create(assets.image`myImage24`, SpriteKind.nametag)
arrownametags()
game.onUpdate(function () {
    if (mySprite.top > scene.cameraProperty(CameraProperty.Bottom) || mySprite.bottom < scene.cameraProperty(CameraProperty.Top)) {
        characterAnimations.setCharacterAnimationsEnabled(mySprite11, true)
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim71`,
        200,
        characterAnimations.rule(Predicate.MovingUp)
        )
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim65`,
        200,
        characterAnimations.rule(Predicate.MovingDown)
        )
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim70`,
        200,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim69`,
        200,
        characterAnimations.rule(Predicate.MovingRight)
        )
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim65`,
        200,
        characterAnimations.rule(Predicate.NotMoving)
        )
    } else {
        characterAnimations.setCharacterAnimationsEnabled(mySprite11, false)
        mySprite11.setImage(assets.image`myImage23`)
    }
    if (mySprite2.top > scene.cameraProperty(CameraProperty.Bottom) || mySprite2.bottom < scene.cameraProperty(CameraProperty.Top)) {
        characterAnimations.setCharacterAnimationsEnabled(mySprite12, true)
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim75`,
        200,
        characterAnimations.rule(Predicate.MovingUp)
        )
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim72`,
        200,
        characterAnimations.rule(Predicate.MovingDown)
        )
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim74`,
        200,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim73`,
        200,
        characterAnimations.rule(Predicate.MovingRight)
        )
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim72`,
        200,
        characterAnimations.rule(Predicate.NotMoving)
        )
    } else {
        characterAnimations.setCharacterAnimationsEnabled(mySprite12, false)
        mySprite12.setImage(assets.image`myImage23`)
    }
    if (mySprite3.top > scene.cameraProperty(CameraProperty.Bottom) || mySprite3.bottom < scene.cameraProperty(CameraProperty.Top)) {
        characterAnimations.setCharacterAnimationsEnabled(mySprite13, true)
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim78`,
        200,
        characterAnimations.rule(Predicate.MovingUp)
        )
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim66`,
        200,
        characterAnimations.rule(Predicate.MovingDown)
        )
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim77`,
        200,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim76`,
        200,
        characterAnimations.rule(Predicate.MovingRight)
        )
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim66`,
        200,
        characterAnimations.rule(Predicate.NotMoving)
        )
    } else {
        characterAnimations.setCharacterAnimationsEnabled(mySprite13, false)
        mySprite13.setImage(assets.image`myImage23`)
    }
    if (mySprite4.top > scene.cameraProperty(CameraProperty.Bottom) || mySprite4.bottom < scene.cameraProperty(CameraProperty.Top)) {
        characterAnimations.setCharacterAnimationsEnabled(mySprite14, true)
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim81`,
        200,
        characterAnimations.rule(Predicate.MovingUp)
        )
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim67`,
        200,
        characterAnimations.rule(Predicate.MovingDown)
        )
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim80`,
        200,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim79`,
        200,
        characterAnimations.rule(Predicate.MovingRight)
        )
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim67`,
        200,
        characterAnimations.rule(Predicate.NotMoving)
        )
    } else {
        characterAnimations.setCharacterAnimationsEnabled(mySprite14, false)
        mySprite14.setImage(assets.image`myImage23`)
    }
})
game.onUpdate(function () {
    if (mySprite.left > scene.cameraProperty(CameraProperty.Right) || mySprite.right < scene.cameraProperty(CameraProperty.Left)) {
        characterAnimations.setCharacterAnimationsEnabled(mySprite11, true)
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim71`,
        200,
        characterAnimations.rule(Predicate.MovingUp)
        )
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim65`,
        200,
        characterAnimations.rule(Predicate.MovingDown)
        )
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim70`,
        200,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim69`,
        200,
        characterAnimations.rule(Predicate.MovingRight)
        )
        characterAnimations.loopFrames(
        mySprite11,
        assets.animation`myAnim65`,
        200,
        characterAnimations.rule(Predicate.NotMoving)
        )
    } else {
        characterAnimations.setCharacterAnimationsEnabled(mySprite11, false)
        mySprite11.setImage(assets.image`myImage23`)
    }
    if (mySprite2.left > scene.cameraProperty(CameraProperty.Right) || mySprite2.right < scene.cameraProperty(CameraProperty.Left)) {
        characterAnimations.setCharacterAnimationsEnabled(mySprite12, true)
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim75`,
        200,
        characterAnimations.rule(Predicate.MovingUp)
        )
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim72`,
        200,
        characterAnimations.rule(Predicate.MovingDown)
        )
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim74`,
        200,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim73`,
        200,
        characterAnimations.rule(Predicate.MovingRight)
        )
        characterAnimations.loopFrames(
        mySprite12,
        assets.animation`myAnim72`,
        200,
        characterAnimations.rule(Predicate.NotMoving)
        )
    } else {
        characterAnimations.setCharacterAnimationsEnabled(mySprite12, false)
        mySprite12.setImage(assets.image`myImage23`)
    }
    if (mySprite3.left > scene.cameraProperty(CameraProperty.Right) || mySprite3.right < scene.cameraProperty(CameraProperty.Left)) {
        characterAnimations.setCharacterAnimationsEnabled(mySprite13, true)
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim78`,
        200,
        characterAnimations.rule(Predicate.MovingUp)
        )
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim66`,
        200,
        characterAnimations.rule(Predicate.MovingDown)
        )
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim77`,
        200,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim76`,
        200,
        characterAnimations.rule(Predicate.MovingRight)
        )
        characterAnimations.loopFrames(
        mySprite13,
        assets.animation`myAnim66`,
        200,
        characterAnimations.rule(Predicate.NotMoving)
        )
    } else {
        characterAnimations.setCharacterAnimationsEnabled(mySprite13, false)
        mySprite13.setImage(assets.image`myImage23`)
    }
    if (mySprite4.left > scene.cameraProperty(CameraProperty.Right) || mySprite4.right < scene.cameraProperty(CameraProperty.Left)) {
        characterAnimations.setCharacterAnimationsEnabled(mySprite14, true)
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim81`,
        200,
        characterAnimations.rule(Predicate.MovingUp)
        )
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim67`,
        200,
        characterAnimations.rule(Predicate.MovingDown)
        )
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim80`,
        200,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim79`,
        200,
        characterAnimations.rule(Predicate.MovingRight)
        )
        characterAnimations.loopFrames(
        mySprite14,
        assets.animation`myAnim67`,
        200,
        characterAnimations.rule(Predicate.NotMoving)
        )
    } else {
        characterAnimations.setCharacterAnimationsEnabled(mySprite14, false)
        mySprite14.setImage(assets.image`myImage23`)
    }
})
game.onUpdate(function () {
    if (running) {
        controller.moveSprite(mySprite, 100, 0)
    } else {
        controller.moveSprite(mySprite, 50, 0)
    }
    if (_2running) {
        controller.player2.moveSprite(mySprite2, 100, 0)
    } else {
        controller.player2.moveSprite(mySprite2, 50, 0)
    }
    if (_3running) {
        controller.player3.moveSprite(mySprite3, 100, 0)
    } else {
        controller.player3.moveSprite(mySprite3, 50, 0)
    }
    if (_4running) {
        controller.player4.moveSprite(mySprite4, 100, 0)
    } else {
        controller.player4.moveSprite(mySprite4, 50, 0)
    }
})
game.onUpdate(function () {
    if (running == true) {
        characterAnimations.loopFrames(
        mySprite,
        assets.animation`runleft`,
        100,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite,
        assets.animation`myAnim35`,
        100,
        characterAnimations.rule(Predicate.MovingRight, Predicate.NotMoving)
        )
    } else {
        characterAnimations.loopFrames(
        mySprite,
        assets.animation`myAnim`,
        150,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite,
        assets.animation`myAnim0`,
        150,
        characterAnimations.rule(Predicate.MovingRight)
        )
    }
    if (running == true) {
        characterAnimations.loopFrames(
        mySprite2,
        assets.animation`myAnim36`,
        100,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite2,
        assets.animation`myAnim37`,
        100,
        characterAnimations.rule(Predicate.MovingRight)
        )
    } else {
        characterAnimations.loopFrames(
        mySprite2,
        assets.animation`myAnim10`,
        150,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite2,
        assets.animation`myAnim11`,
        150,
        characterAnimations.rule(Predicate.MovingRight)
        )
    }
    if (running == true) {
        characterAnimations.loopFrames(
        mySprite3,
        assets.animation`myAnim38`,
        100,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite3,
        assets.animation`myAnim39`,
        100,
        characterAnimations.rule(Predicate.MovingRight)
        )
    } else {
        characterAnimations.loopFrames(
        mySprite3,
        assets.animation`myAnim21`,
        150,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite3,
        assets.animation`myAnim22`,
        150,
        characterAnimations.rule(Predicate.MovingRight)
        )
    }
    if (running == true) {
        characterAnimations.loopFrames(
        mySprite4,
        assets.animation`myAnim50`,
        100,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite4,
        assets.animation`myAnim51`,
        100,
        characterAnimations.rule(Predicate.MovingRight)
        )
    } else {
        characterAnimations.loopFrames(
        mySprite4,
        assets.animation`myAnim34`,
        150,
        characterAnimations.rule(Predicate.MovingLeft)
        )
        characterAnimations.loopFrames(
        mySprite4,
        assets.animation`myAnim40`,
        150,
        characterAnimations.rule(Predicate.MovingRight)
        )
    }
})
game.onUpdate(function () {
    if (alldead == 4) {
        game.setGameOverMessage(false, "U LOSE HUR HUR HURDY HUR!")
        game.setGameOverEffect(false, effects.dissolve)
        game.gameOver(false)
    }
})
game.onUpdateInterval(15000, function () {
    if (will_fight) {
        willattack = randint(0, 5)
        if (willattack == 0) {
            animation.runImageAnimation(
            Willway,
            assets.animation`WillPreparingGun`,
            100,
            false
            )
            timer.background(function () {
                pause(600)
                Willway.startEffect(effects.spray)
                for (let index = 0; index < 20; index++) {
                    projectile6 = sprites.createProjectileFromSprite(assets.image`myImage12`, Willway, -100, 0)
                    projectile6.setKind(SpriteKind.bullet)
                    pause(500)
                }
                effects.clearParticles(Willway)
                animation.runImageAnimation(
                Willway,
                assets.animation`WillPuttingHandsDownHalfway`,
                100,
                false
                )
            })
        } else if (willattack == 1) {
            animation.runImageAnimation(
            Willway,
            assets.animation`WillEatCake`,
            100,
            false
            )
            Willway.startEffect(effects.spray)
            timer.background(function () {
                pause(1900)
                effects.clearParticles(Willway)
                statusbar2.value += 40
                animation.runImageAnimation(
                Willway,
                assets.animation`WillPuttingHandsDownHalfway`,
                100,
                false
                )
            })
        } else if (willattack == 2) {
            animation.runImageAnimation(
            Willway,
            assets.animation`WillSummoning`,
            50,
            false
            )
            timer.background(function () {
                pause(1000)
                scene.cameraShake(4, 10000)
                animation.runImageAnimation(
                Willway,
                assets.animation`WillSummoned`,
                50,
                true
                )
                mySprite9 = sprites.create(img`
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    . . . . . . . . . . . . . . . . 
                    `, SpriteKind.elephant)
                animation.runImageAnimation(
                mySprite9,
                assets.animation`Elephant`,
                150,
                true
                )
                tiles.placeOnTile(mySprite9, Willway.tilemapLocation())
                mySprite9.vx = -25
                mySprite9.ay = 400
                timer.background(function () {
                    pause(10000)
                    animation.runImageAnimation(
                    Willway,
                    assets.animation`WillPuttingHandsDown`,
                    50,
                    false
                    )
                    sprites.destroy(mySprite9)
                })
            })
        } else if (willattack == 3) {
            animation.runImageAnimation(
            Willway,
            assets.animation`WillSummoning`,
            50,
            false
            )
            timer.background(function () {
                pause(1000)
                bags = true
                animation.runImageAnimation(
                Willway,
                assets.animation`WillSummoned`,
                50,
                true
                )
                timer.background(function () {
                    pause(10000)
                    animation.runImageAnimation(
                    Willway,
                    assets.animation`WillPuttingHandsDown`,
                    50,
                    false
                    )
                    bags = false
                })
            })
        } else if (willattack == 4) {
            animation.runImageAnimation(
            Willway,
            assets.animation`WillSummoning`,
            50,
            false
            )
            timer.background(function () {
                pause(1000)
                catsndogs = true
                animation.runImageAnimation(
                Willway,
                assets.animation`WillSummoned`,
                50,
                true
                )
                timer.background(function () {
                    pause(10000)
                    animation.runImageAnimation(
                    Willway,
                    assets.animation`WillPuttingHandsDown`,
                    50,
                    false
                    )
                    catsndogs = false
                })
            })
        } else {
            animation.runImageAnimation(
            Willway,
            assets.animation`WillCat`,
            100,
            false
            )
            timer.background(function () {
                pause(1000)
                mySprite10 = sprites.create(assets.image`myImage8`, SpriteKind.cat)
                mySprite10.startEffect(effects.spray)
                mySprite10.vx = -100
                mySprite10.vy = 50
                mySprite10.setBounceOnWall(true)
                mySprite10.setStayInScreen(true)
                tiles.placeOnTile(mySprite10, Willway.tilemapLocation())
                timer.background(function () {
                    pause(10000)
                    effects.clearParticles(mySprite10)
                    animation.runImageAnimation(
                    Willway,
                    assets.animation`WillPuttingHandsDown`,
                    50,
                    false
                    )
                    sprites.destroy(mySprite10)
                })
            })
        }
    }
})
game.onUpdateInterval(1000, function () {
    if (level2) {
        projectile5 = sprites.createProjectileFromSprite(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, mySprite6, -75, 0)
        projectile5.y += randint(56, -56)
        projectile5.setKind(SpriteKind.explodingkulfi)
        animation.runImageAnimation(
        projectile5,
        assets.animation`myAnim58`,
        50,
        true
        )
    }
})
forever(function () {
	
})
forever(function () {
	
})
game.onUpdateInterval(500, function () {
    if (bags) {
        projectile7 = sprites.createProjectileFromSide(assets.image`myImage10`, 0, 100)
        projectile7.setKind(SpriteKind.bag)
        projectile7.x = scene.cameraProperty(CameraProperty.Left) + randint(0, 160)
        projectile7.y = scene.cameraProperty(CameraProperty.Top)
    }
})
game.onUpdateInterval(500, function () {
    if (catsndogs) {
        dogorcat = randint(0, 1)
        if (dogorcat == 0) {
            projectile8 = sprites.createProjectileFromSide(assets.image`myImage8`, 0, 100)
            projectile8.setKind(SpriteKind.animal)
            projectile8.x = scene.cameraProperty(CameraProperty.Left) + randint(0, 160)
            projectile8.y = scene.cameraProperty(CameraProperty.Top)
        } else {
            projectile9 = sprites.createProjectileFromSide(assets.image`myImage9`, 0, 100)
            projectile9.setKind(SpriteKind.animal)
            projectile9.x = scene.cameraProperty(CameraProperty.Left) + randint(0, 160)
            projectile9.y = scene.cameraProperty(CameraProperty.Top)
        }
    }
})
game.onUpdateInterval(10000, function () {
    if (level1) {
        mySprite8 = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.bus)
        animation.runImageAnimation(
        mySprite8,
        assets.animation`myAnim54`,
        150,
        true
        )
        mySprite8.vx = -25
        tiles.placeOnRandomTile(mySprite8, assets.tile`myTile14`)
        mySprite8.setFlag(SpriteFlag.GhostThroughWalls, true)
    }
})
