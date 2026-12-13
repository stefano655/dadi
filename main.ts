input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(1, 7))
    music.play(music.stringPlayable("E B C A B G A F ", 201), music.PlaybackMode.UntilDone)
})
