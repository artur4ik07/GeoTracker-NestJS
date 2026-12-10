/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 40.0, "minX": 0.0, "maxY": 1026.0, "series": [{"data": [[0.0, 40.0], [0.1, 66.0], [0.2, 74.0], [0.3, 79.0], [0.4, 87.0], [0.5, 92.0], [0.6, 99.0], [0.7, 105.0], [0.8, 108.0], [0.9, 113.0], [1.0, 119.0], [1.1, 124.0], [1.2, 126.0], [1.3, 132.0], [1.4, 138.0], [1.5, 142.0], [1.6, 146.0], [1.7, 152.0], [1.8, 155.0], [1.9, 161.0], [2.0, 169.0], [2.1, 179.0], [2.2, 193.0], [2.3, 203.0], [2.4, 233.0], [2.5, 251.0], [2.6, 261.0], [2.7, 267.0], [2.8, 272.0], [2.9, 276.0], [3.0, 283.0], [3.1, 291.0], [3.2, 293.0], [3.3, 297.0], [3.4, 300.0], [3.5, 302.0], [3.6, 306.0], [3.7, 309.0], [3.8, 312.0], [3.9, 314.0], [4.0, 315.0], [4.1, 317.0], [4.2, 318.0], [4.3, 319.0], [4.4, 321.0], [4.5, 322.0], [4.6, 323.0], [4.7, 324.0], [4.8, 325.0], [4.9, 326.0], [5.0, 327.0], [5.1, 327.0], [5.2, 328.0], [5.3, 329.0], [5.4, 330.0], [5.5, 331.0], [5.6, 331.0], [5.7, 332.0], [5.8, 332.0], [5.9, 333.0], [6.0, 333.0], [6.1, 334.0], [6.2, 335.0], [6.3, 335.0], [6.4, 335.0], [6.5, 336.0], [6.6, 336.0], [6.7, 336.0], [6.8, 337.0], [6.9, 337.0], [7.0, 337.0], [7.1, 338.0], [7.2, 338.0], [7.3, 339.0], [7.4, 339.0], [7.5, 339.0], [7.6, 340.0], [7.7, 340.0], [7.8, 341.0], [7.9, 341.0], [8.0, 342.0], [8.1, 342.0], [8.2, 343.0], [8.3, 343.0], [8.4, 343.0], [8.5, 343.0], [8.6, 344.0], [8.7, 344.0], [8.8, 345.0], [8.9, 345.0], [9.0, 345.0], [9.1, 346.0], [9.2, 346.0], [9.3, 346.0], [9.4, 347.0], [9.5, 347.0], [9.6, 348.0], [9.7, 348.0], [9.8, 349.0], [9.9, 350.0], [10.0, 350.0], [10.1, 351.0], [10.2, 351.0], [10.3, 352.0], [10.4, 352.0], [10.5, 353.0], [10.6, 353.0], [10.7, 353.0], [10.8, 354.0], [10.9, 354.0], [11.0, 355.0], [11.1, 355.0], [11.2, 355.0], [11.3, 356.0], [11.4, 356.0], [11.5, 356.0], [11.6, 356.0], [11.7, 357.0], [11.8, 357.0], [11.9, 357.0], [12.0, 357.0], [12.1, 358.0], [12.2, 358.0], [12.3, 358.0], [12.4, 358.0], [12.5, 359.0], [12.6, 359.0], [12.7, 359.0], [12.8, 360.0], [12.9, 360.0], [13.0, 360.0], [13.1, 361.0], [13.2, 361.0], [13.3, 361.0], [13.4, 361.0], [13.5, 362.0], [13.6, 362.0], [13.7, 362.0], [13.8, 362.0], [13.9, 363.0], [14.0, 363.0], [14.1, 363.0], [14.2, 363.0], [14.3, 363.0], [14.4, 364.0], [14.5, 364.0], [14.6, 364.0], [14.7, 364.0], [14.8, 365.0], [14.9, 365.0], [15.0, 365.0], [15.1, 366.0], [15.2, 366.0], [15.3, 366.0], [15.4, 366.0], [15.5, 367.0], [15.6, 367.0], [15.7, 367.0], [15.8, 367.0], [15.9, 367.0], [16.0, 367.0], [16.1, 368.0], [16.2, 368.0], [16.3, 368.0], [16.4, 369.0], [16.5, 369.0], [16.6, 369.0], [16.7, 369.0], [16.8, 370.0], [16.9, 370.0], [17.0, 370.0], [17.1, 370.0], [17.2, 370.0], [17.3, 370.0], [17.4, 371.0], [17.5, 371.0], [17.6, 371.0], [17.7, 371.0], [17.8, 372.0], [17.9, 372.0], [18.0, 372.0], [18.1, 372.0], [18.2, 372.0], [18.3, 373.0], [18.4, 373.0], [18.5, 373.0], [18.6, 373.0], [18.7, 373.0], [18.8, 373.0], [18.9, 374.0], [19.0, 374.0], [19.1, 374.0], [19.2, 374.0], [19.3, 375.0], [19.4, 375.0], [19.5, 375.0], [19.6, 375.0], [19.7, 375.0], [19.8, 376.0], [19.9, 376.0], [20.0, 376.0], [20.1, 376.0], [20.2, 376.0], [20.3, 377.0], [20.4, 377.0], [20.5, 377.0], [20.6, 377.0], [20.7, 377.0], [20.8, 377.0], [20.9, 377.0], [21.0, 378.0], [21.1, 378.0], [21.2, 378.0], [21.3, 378.0], [21.4, 378.0], [21.5, 379.0], [21.6, 379.0], [21.7, 379.0], [21.8, 379.0], [21.9, 379.0], [22.0, 380.0], [22.1, 380.0], [22.2, 380.0], [22.3, 380.0], [22.4, 380.0], [22.5, 380.0], [22.6, 381.0], [22.7, 381.0], [22.8, 381.0], [22.9, 381.0], [23.0, 381.0], [23.1, 382.0], [23.2, 382.0], [23.3, 382.0], [23.4, 382.0], [23.5, 382.0], [23.6, 383.0], [23.7, 383.0], [23.8, 383.0], [23.9, 383.0], [24.0, 383.0], [24.1, 383.0], [24.2, 384.0], [24.3, 384.0], [24.4, 384.0], [24.5, 384.0], [24.6, 384.0], [24.7, 385.0], [24.8, 385.0], [24.9, 385.0], [25.0, 385.0], [25.1, 385.0], [25.2, 385.0], [25.3, 386.0], [25.4, 386.0], [25.5, 386.0], [25.6, 386.0], [25.7, 387.0], [25.8, 387.0], [25.9, 387.0], [26.0, 387.0], [26.1, 387.0], [26.2, 388.0], [26.3, 388.0], [26.4, 388.0], [26.5, 388.0], [26.6, 388.0], [26.7, 389.0], [26.8, 389.0], [26.9, 389.0], [27.0, 389.0], [27.1, 389.0], [27.2, 389.0], [27.3, 390.0], [27.4, 390.0], [27.5, 390.0], [27.6, 390.0], [27.7, 390.0], [27.8, 391.0], [27.9, 391.0], [28.0, 391.0], [28.1, 391.0], [28.2, 391.0], [28.3, 392.0], [28.4, 392.0], [28.5, 392.0], [28.6, 392.0], [28.7, 392.0], [28.8, 393.0], [28.9, 393.0], [29.0, 393.0], [29.1, 393.0], [29.2, 393.0], [29.3, 394.0], [29.4, 394.0], [29.5, 394.0], [29.6, 394.0], [29.7, 394.0], [29.8, 395.0], [29.9, 395.0], [30.0, 395.0], [30.1, 395.0], [30.2, 395.0], [30.3, 396.0], [30.4, 396.0], [30.5, 396.0], [30.6, 396.0], [30.7, 396.0], [30.8, 397.0], [30.9, 397.0], [31.0, 397.0], [31.1, 397.0], [31.2, 398.0], [31.3, 398.0], [31.4, 398.0], [31.5, 398.0], [31.6, 399.0], [31.7, 399.0], [31.8, 399.0], [31.9, 399.0], [32.0, 399.0], [32.1, 399.0], [32.2, 400.0], [32.3, 400.0], [32.4, 400.0], [32.5, 400.0], [32.6, 400.0], [32.7, 401.0], [32.8, 401.0], [32.9, 401.0], [33.0, 401.0], [33.1, 402.0], [33.2, 402.0], [33.3, 402.0], [33.4, 402.0], [33.5, 403.0], [33.6, 403.0], [33.7, 403.0], [33.8, 403.0], [33.9, 403.0], [34.0, 404.0], [34.1, 404.0], [34.2, 404.0], [34.3, 404.0], [34.4, 404.0], [34.5, 404.0], [34.6, 405.0], [34.7, 405.0], [34.8, 405.0], [34.9, 405.0], [35.0, 406.0], [35.1, 406.0], [35.2, 406.0], [35.3, 406.0], [35.4, 407.0], [35.5, 407.0], [35.6, 407.0], [35.7, 407.0], [35.8, 407.0], [35.9, 408.0], [36.0, 408.0], [36.1, 408.0], [36.2, 408.0], [36.3, 409.0], [36.4, 409.0], [36.5, 409.0], [36.6, 409.0], [36.7, 410.0], [36.8, 410.0], [36.9, 410.0], [37.0, 410.0], [37.1, 411.0], [37.2, 411.0], [37.3, 411.0], [37.4, 412.0], [37.5, 412.0], [37.6, 412.0], [37.7, 413.0], [37.8, 413.0], [37.9, 413.0], [38.0, 413.0], [38.1, 414.0], [38.2, 414.0], [38.3, 414.0], [38.4, 414.0], [38.5, 415.0], [38.6, 415.0], [38.7, 415.0], [38.8, 416.0], [38.9, 416.0], [39.0, 416.0], [39.1, 416.0], [39.2, 417.0], [39.3, 417.0], [39.4, 417.0], [39.5, 418.0], [39.6, 418.0], [39.7, 418.0], [39.8, 419.0], [39.9, 419.0], [40.0, 419.0], [40.1, 420.0], [40.2, 420.0], [40.3, 420.0], [40.4, 421.0], [40.5, 421.0], [40.6, 421.0], [40.7, 422.0], [40.8, 422.0], [40.9, 422.0], [41.0, 422.0], [41.1, 423.0], [41.2, 423.0], [41.3, 423.0], [41.4, 423.0], [41.5, 424.0], [41.6, 424.0], [41.7, 424.0], [41.8, 425.0], [41.9, 425.0], [42.0, 425.0], [42.1, 425.0], [42.2, 425.0], [42.3, 426.0], [42.4, 426.0], [42.5, 426.0], [42.6, 427.0], [42.7, 427.0], [42.8, 427.0], [42.9, 427.0], [43.0, 428.0], [43.1, 428.0], [43.2, 428.0], [43.3, 429.0], [43.4, 429.0], [43.5, 429.0], [43.6, 430.0], [43.7, 430.0], [43.8, 430.0], [43.9, 430.0], [44.0, 431.0], [44.1, 431.0], [44.2, 431.0], [44.3, 432.0], [44.4, 432.0], [44.5, 433.0], [44.6, 433.0], [44.7, 433.0], [44.8, 433.0], [44.9, 434.0], [45.0, 434.0], [45.1, 434.0], [45.2, 435.0], [45.3, 435.0], [45.4, 436.0], [45.5, 436.0], [45.6, 437.0], [45.7, 437.0], [45.8, 437.0], [45.9, 438.0], [46.0, 438.0], [46.1, 438.0], [46.2, 439.0], [46.3, 439.0], [46.4, 440.0], [46.5, 440.0], [46.6, 441.0], [46.7, 441.0], [46.8, 442.0], [46.9, 442.0], [47.0, 443.0], [47.1, 444.0], [47.2, 444.0], [47.3, 445.0], [47.4, 445.0], [47.5, 446.0], [47.6, 446.0], [47.7, 447.0], [47.8, 447.0], [47.9, 448.0], [48.0, 448.0], [48.1, 449.0], [48.2, 450.0], [48.3, 450.0], [48.4, 451.0], [48.5, 451.0], [48.6, 452.0], [48.7, 453.0], [48.8, 453.0], [48.9, 454.0], [49.0, 455.0], [49.1, 455.0], [49.2, 456.0], [49.3, 457.0], [49.4, 457.0], [49.5, 457.0], [49.6, 458.0], [49.7, 458.0], [49.8, 459.0], [49.9, 460.0], [50.0, 460.0], [50.1, 461.0], [50.2, 461.0], [50.3, 462.0], [50.4, 463.0], [50.5, 464.0], [50.6, 464.0], [50.7, 465.0], [50.8, 465.0], [50.9, 466.0], [51.0, 466.0], [51.1, 467.0], [51.2, 467.0], [51.3, 468.0], [51.4, 469.0], [51.5, 469.0], [51.6, 470.0], [51.7, 470.0], [51.8, 470.0], [51.9, 471.0], [52.0, 472.0], [52.1, 472.0], [52.2, 473.0], [52.3, 473.0], [52.4, 474.0], [52.5, 474.0], [52.6, 475.0], [52.7, 476.0], [52.8, 476.0], [52.9, 477.0], [53.0, 477.0], [53.1, 478.0], [53.2, 479.0], [53.3, 479.0], [53.4, 480.0], [53.5, 481.0], [53.6, 481.0], [53.7, 482.0], [53.8, 482.0], [53.9, 483.0], [54.0, 483.0], [54.1, 484.0], [54.2, 484.0], [54.3, 485.0], [54.4, 486.0], [54.5, 486.0], [54.6, 487.0], [54.7, 487.0], [54.8, 488.0], [54.9, 489.0], [55.0, 490.0], [55.1, 491.0], [55.2, 492.0], [55.3, 492.0], [55.4, 493.0], [55.5, 494.0], [55.6, 495.0], [55.7, 495.0], [55.8, 496.0], [55.9, 498.0], [56.0, 498.0], [56.1, 499.0], [56.2, 499.0], [56.3, 500.0], [56.4, 501.0], [56.5, 502.0], [56.6, 502.0], [56.7, 503.0], [56.8, 504.0], [56.9, 504.0], [57.0, 505.0], [57.1, 506.0], [57.2, 507.0], [57.3, 508.0], [57.4, 509.0], [57.5, 509.0], [57.6, 510.0], [57.7, 511.0], [57.8, 511.0], [57.9, 512.0], [58.0, 513.0], [58.1, 513.0], [58.2, 514.0], [58.3, 515.0], [58.4, 515.0], [58.5, 516.0], [58.6, 517.0], [58.7, 517.0], [58.8, 518.0], [58.9, 518.0], [59.0, 519.0], [59.1, 520.0], [59.2, 521.0], [59.3, 521.0], [59.4, 521.0], [59.5, 522.0], [59.6, 522.0], [59.7, 523.0], [59.8, 523.0], [59.9, 524.0], [60.0, 525.0], [60.1, 525.0], [60.2, 526.0], [60.3, 526.0], [60.4, 527.0], [60.5, 528.0], [60.6, 528.0], [60.7, 529.0], [60.8, 530.0], [60.9, 530.0], [61.0, 531.0], [61.1, 531.0], [61.2, 532.0], [61.3, 533.0], [61.4, 534.0], [61.5, 534.0], [61.6, 534.0], [61.7, 535.0], [61.8, 536.0], [61.9, 537.0], [62.0, 537.0], [62.1, 538.0], [62.2, 538.0], [62.3, 539.0], [62.4, 539.0], [62.5, 540.0], [62.6, 540.0], [62.7, 541.0], [62.8, 541.0], [62.9, 542.0], [63.0, 543.0], [63.1, 543.0], [63.2, 544.0], [63.3, 544.0], [63.4, 545.0], [63.5, 545.0], [63.6, 546.0], [63.7, 547.0], [63.8, 548.0], [63.9, 548.0], [64.0, 549.0], [64.1, 549.0], [64.2, 549.0], [64.3, 550.0], [64.4, 551.0], [64.5, 551.0], [64.6, 551.0], [64.7, 552.0], [64.8, 552.0], [64.9, 553.0], [65.0, 553.0], [65.1, 554.0], [65.2, 554.0], [65.3, 554.0], [65.4, 555.0], [65.5, 555.0], [65.6, 556.0], [65.7, 556.0], [65.8, 557.0], [65.9, 557.0], [66.0, 557.0], [66.1, 558.0], [66.2, 558.0], [66.3, 559.0], [66.4, 559.0], [66.5, 560.0], [66.6, 560.0], [66.7, 561.0], [66.8, 561.0], [66.9, 562.0], [67.0, 562.0], [67.1, 563.0], [67.2, 563.0], [67.3, 563.0], [67.4, 564.0], [67.5, 564.0], [67.6, 565.0], [67.7, 565.0], [67.8, 565.0], [67.9, 566.0], [68.0, 566.0], [68.1, 566.0], [68.2, 567.0], [68.3, 567.0], [68.4, 568.0], [68.5, 569.0], [68.6, 569.0], [68.7, 570.0], [68.8, 570.0], [68.9, 571.0], [69.0, 571.0], [69.1, 572.0], [69.2, 572.0], [69.3, 572.0], [69.4, 573.0], [69.5, 573.0], [69.6, 574.0], [69.7, 574.0], [69.8, 575.0], [69.9, 575.0], [70.0, 576.0], [70.1, 576.0], [70.2, 577.0], [70.3, 577.0], [70.4, 577.0], [70.5, 578.0], [70.6, 578.0], [70.7, 579.0], [70.8, 579.0], [70.9, 579.0], [71.0, 580.0], [71.1, 580.0], [71.2, 580.0], [71.3, 580.0], [71.4, 581.0], [71.5, 581.0], [71.6, 581.0], [71.7, 582.0], [71.8, 582.0], [71.9, 582.0], [72.0, 583.0], [72.1, 583.0], [72.2, 583.0], [72.3, 584.0], [72.4, 584.0], [72.5, 584.0], [72.6, 585.0], [72.7, 585.0], [72.8, 586.0], [72.9, 586.0], [73.0, 587.0], [73.1, 587.0], [73.2, 587.0], [73.3, 588.0], [73.4, 588.0], [73.5, 588.0], [73.6, 589.0], [73.7, 589.0], [73.8, 589.0], [73.9, 590.0], [74.0, 590.0], [74.1, 591.0], [74.2, 591.0], [74.3, 591.0], [74.4, 592.0], [74.5, 592.0], [74.6, 593.0], [74.7, 593.0], [74.8, 593.0], [74.9, 594.0], [75.0, 594.0], [75.1, 595.0], [75.2, 595.0], [75.3, 596.0], [75.4, 596.0], [75.5, 597.0], [75.6, 597.0], [75.7, 597.0], [75.8, 597.0], [75.9, 598.0], [76.0, 599.0], [76.1, 599.0], [76.2, 600.0], [76.3, 600.0], [76.4, 600.0], [76.5, 601.0], [76.6, 601.0], [76.7, 602.0], [76.8, 602.0], [76.9, 602.0], [77.0, 602.0], [77.1, 603.0], [77.2, 603.0], [77.3, 604.0], [77.4, 604.0], [77.5, 604.0], [77.6, 605.0], [77.7, 605.0], [77.8, 606.0], [77.9, 606.0], [78.0, 606.0], [78.1, 607.0], [78.2, 607.0], [78.3, 608.0], [78.4, 608.0], [78.5, 608.0], [78.6, 609.0], [78.7, 609.0], [78.8, 610.0], [78.9, 610.0], [79.0, 611.0], [79.1, 611.0], [79.2, 612.0], [79.3, 612.0], [79.4, 612.0], [79.5, 613.0], [79.6, 613.0], [79.7, 614.0], [79.8, 614.0], [79.9, 615.0], [80.0, 615.0], [80.1, 616.0], [80.2, 616.0], [80.3, 616.0], [80.4, 617.0], [80.5, 617.0], [80.6, 618.0], [80.7, 618.0], [80.8, 619.0], [80.9, 619.0], [81.0, 620.0], [81.1, 621.0], [81.2, 621.0], [81.3, 622.0], [81.4, 622.0], [81.5, 623.0], [81.6, 624.0], [81.7, 624.0], [81.8, 624.0], [81.9, 625.0], [82.0, 626.0], [82.1, 626.0], [82.2, 626.0], [82.3, 627.0], [82.4, 628.0], [82.5, 629.0], [82.6, 630.0], [82.7, 631.0], [82.8, 631.0], [82.9, 632.0], [83.0, 633.0], [83.1, 633.0], [83.2, 634.0], [83.3, 634.0], [83.4, 635.0], [83.5, 636.0], [83.6, 637.0], [83.7, 637.0], [83.8, 638.0], [83.9, 638.0], [84.0, 639.0], [84.1, 640.0], [84.2, 641.0], [84.3, 642.0], [84.4, 642.0], [84.5, 643.0], [84.6, 643.0], [84.7, 644.0], [84.8, 645.0], [84.9, 646.0], [85.0, 646.0], [85.1, 647.0], [85.2, 648.0], [85.3, 649.0], [85.4, 650.0], [85.5, 651.0], [85.6, 651.0], [85.7, 652.0], [85.8, 653.0], [85.9, 654.0], [86.0, 655.0], [86.1, 656.0], [86.2, 657.0], [86.3, 657.0], [86.4, 658.0], [86.5, 659.0], [86.6, 660.0], [86.7, 660.0], [86.8, 661.0], [86.9, 662.0], [87.0, 663.0], [87.1, 663.0], [87.2, 664.0], [87.3, 665.0], [87.4, 665.0], [87.5, 666.0], [87.6, 667.0], [87.7, 668.0], [87.8, 668.0], [87.9, 669.0], [88.0, 669.0], [88.1, 670.0], [88.2, 671.0], [88.3, 672.0], [88.4, 672.0], [88.5, 673.0], [88.6, 673.0], [88.7, 674.0], [88.8, 675.0], [88.9, 675.0], [89.0, 676.0], [89.1, 677.0], [89.2, 678.0], [89.3, 678.0], [89.4, 679.0], [89.5, 680.0], [89.6, 681.0], [89.7, 682.0], [89.8, 683.0], [89.9, 684.0], [90.0, 685.0], [90.1, 686.0], [90.2, 687.0], [90.3, 688.0], [90.4, 688.0], [90.5, 689.0], [90.6, 691.0], [90.7, 691.0], [90.8, 692.0], [90.9, 693.0], [91.0, 694.0], [91.1, 695.0], [91.2, 696.0], [91.3, 698.0], [91.4, 700.0], [91.5, 702.0], [91.6, 704.0], [91.7, 705.0], [91.8, 705.0], [91.9, 707.0], [92.0, 708.0], [92.1, 709.0], [92.2, 711.0], [92.3, 712.0], [92.4, 713.0], [92.5, 714.0], [92.6, 716.0], [92.7, 716.0], [92.8, 718.0], [92.9, 719.0], [93.0, 720.0], [93.1, 722.0], [93.2, 724.0], [93.3, 726.0], [93.4, 727.0], [93.5, 728.0], [93.6, 729.0], [93.7, 731.0], [93.8, 733.0], [93.9, 735.0], [94.0, 736.0], [94.1, 738.0], [94.2, 738.0], [94.3, 739.0], [94.4, 741.0], [94.5, 742.0], [94.6, 745.0], [94.7, 746.0], [94.8, 748.0], [94.9, 750.0], [95.0, 753.0], [95.1, 755.0], [95.2, 758.0], [95.3, 760.0], [95.4, 764.0], [95.5, 766.0], [95.6, 770.0], [95.7, 775.0], [95.8, 778.0], [95.9, 781.0], [96.0, 786.0], [96.1, 789.0], [96.2, 794.0], [96.3, 796.0], [96.4, 800.0], [96.5, 803.0], [96.6, 806.0], [96.7, 811.0], [96.8, 814.0], [96.9, 816.0], [97.0, 820.0], [97.1, 826.0], [97.2, 827.0], [97.3, 831.0], [97.4, 834.0], [97.5, 836.0], [97.6, 837.0], [97.7, 839.0], [97.8, 840.0], [97.9, 843.0], [98.0, 846.0], [98.1, 852.0], [98.2, 858.0], [98.3, 861.0], [98.4, 866.0], [98.5, 874.0], [98.6, 878.0], [98.7, 884.0], [98.8, 890.0], [98.9, 895.0], [99.0, 902.0], [99.1, 910.0], [99.2, 919.0], [99.3, 933.0], [99.4, 947.0], [99.5, 957.0], [99.6, 969.0], [99.7, 978.0], [99.8, 982.0], [99.9, 991.0], [100.0, 1026.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 6.0, "minX": 0.0, "maxY": 3344.0, "series": [{"data": [[0.0, 71.0], [600.0, 1776.0], [300.0, 3344.0], [700.0, 581.0], [800.0, 299.0], [400.0, 2807.0], [100.0, 192.0], [200.0, 133.0], [900.0, 116.0], [500.0, 2323.0], [1000.0, 6.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1000.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 5089.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6559.0, "series": [{"data": [[0.0, 6559.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5089.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 37.738645418326705, "minX": 1.79685246E12, "maxY": 50.0, "series": [{"data": [[1.79685252E12, 50.0], [1.79685246E12, 37.738645418326705], [1.79685258E12, 49.72981914424349]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685258E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 97.29032258064517, "minX": 1.0, "maxY": 751.2499999999999, "series": [{"data": [[2.0, 558.0], [3.0, 561.0], [4.0, 554.0], [5.0, 531.0], [6.0, 534.0], [7.0, 527.0], [8.0, 400.0], [9.0, 751.2499999999999], [10.0, 264.25], [11.0, 232.00000000000003], [12.0, 277.2307692307692], [13.0, 97.29032258064517], [14.0, 115.44444444444444], [15.0, 169.962962962963], [16.0, 123.1111111111111], [17.0, 179.05882352941177], [18.0, 201.04999999999998], [19.0, 159.73333333333338], [20.0, 127.71875], [21.0, 134.84848484848484], [22.0, 161.68], [23.0, 191.52173913043478], [24.0, 257.3636363636364], [25.0, 401.2857142857143], [26.0, 546.6666666666667], [27.0, 519.0909090909092], [28.0, 297.79999999999995], [29.0, 352.8333333333333], [30.0, 455.9166666666667], [31.0, 399.0526315789473], [32.0, 395.31250000000006], [33.0, 328.5200000000001], [34.0, 287.20833333333337], [35.0, 296.6190476190476], [36.0, 338.0], [37.0, 410.99999999999994], [38.0, 408.28], [39.0, 313.34615384615387], [40.0, 340.1904761904762], [41.0, 356.58333333333337], [42.0, 408.3333333333333], [43.0, 568.0], [44.0, 643.7777777777778], [45.0, 567.8076923076924], [46.0, 382.8799999999999], [47.0, 357.53125], [48.0, 318.73333333333335], [49.0, 484.0], [50.0, 507.618885306311], [1.0, 659.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.57374656593414, 493.8317307692317]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 3660.4166666666665, "minX": 1.79685246E12, "maxY": 799608.6833333333, "series": [{"data": [[1.79685252E12, 799608.6833333333], [1.79685246E12, 171279.91666666666], [1.79685258E12, 618798.3]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685252E12, 17088.75], [1.79685246E12, 3660.4166666666665], [1.79685258E12, 13224.166666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685258E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 377.1593625498012, "minX": 1.79685246E12, "maxY": 510.9609148318805, "series": [{"data": [[1.79685252E12, 510.9609148318805], [1.79685246E12, 377.1593625498012], [1.79685258E12, 503.991398323777]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685258E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 377.10597609561773, "minX": 1.79685246E12, "maxY": 510.9395801331283, "series": [{"data": [[1.79685252E12, 510.9395801331283], [1.79685246E12, 377.10597609561773], [1.79685258E12, 503.98323775915406]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685258E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79685246E12, "maxY": 10.960159362549806, "series": [{"data": [[1.79685252E12, 2.408602150537639], [1.79685246E12, 10.960159362549806], [1.79685258E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685258E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 40.0, "minX": 1.79685246E12, "maxY": 1026.0, "series": [{"data": [[1.79685252E12, 1026.0], [1.79685246E12, 952.0], [1.79685258E12, 995.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685252E12, 689.0], [1.79685246E12, 607.2000000000003], [1.79685258E12, 698.5]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685252E12, 931.1999999999989], [1.79685246E12, 799.4400000000041], [1.79685258E12, 866.6499999999996]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685252E12, 741.0], [1.79685246E12, 670.2], [1.79685258E12, 791.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685252E12, 288.0], [1.79685246E12, 40.0], [1.79685258E12, 282.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685252E12, 473.0], [1.79685246E12, 392.0], [1.79685258E12, 480.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685258E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 95.5, "minX": 51.0, "maxY": 960.0, "series": [{"data": [[51.0, 798.0], [54.0, 960.0], [56.0, 384.0], [57.0, 858.0], [60.0, 657.0], [63.0, 533.0], [65.0, 540.5], [64.0, 768.0], [68.0, 95.5], [71.0, 592.0], [72.0, 673.0], [75.0, 693.0], [74.0, 660.0], [78.0, 655.5], [79.0, 692.0], [80.0, 337.0], [83.0, 526.0], [87.0, 367.0], [86.0, 682.5], [84.0, 532.0], [90.0, 584.0], [91.0, 413.0], [89.0, 401.0], [88.0, 580.0], [92.0, 576.0], [95.0, 555.5], [94.0, 566.0], [93.0, 502.0], [99.0, 423.0], [98.0, 581.0], [97.0, 568.5], [96.0, 543.0], [101.0, 448.0], [102.0, 412.0], [100.0, 413.0], [103.0, 423.0], [106.0, 417.5], [105.0, 409.0], [104.0, 518.5], [107.0, 423.0], [109.0, 458.5], [110.0, 455.0], [111.0, 418.0], [108.0, 437.0], [113.0, 427.0], [114.0, 434.5], [115.0, 481.0], [119.0, 400.5], [117.0, 438.5], [116.0, 407.0], [121.0, 408.0], [120.0, 390.0], [122.0, 347.0], [127.0, 381.0], [125.0, 375.0], [124.0, 346.0], [132.0, 136.0], [134.0, 358.5], [129.0, 370.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 134.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 95.5, "minX": 51.0, "maxY": 960.0, "series": [{"data": [[51.0, 798.0], [54.0, 960.0], [56.0, 384.0], [57.0, 858.0], [60.0, 657.0], [63.0, 533.0], [65.0, 540.5], [64.0, 768.0], [68.0, 95.5], [71.0, 592.0], [72.0, 673.0], [75.0, 693.0], [74.0, 660.0], [78.0, 655.5], [79.0, 692.0], [80.0, 337.0], [83.0, 526.0], [87.0, 367.0], [86.0, 682.5], [84.0, 532.0], [90.0, 584.0], [91.0, 413.0], [89.0, 401.0], [88.0, 580.0], [92.0, 576.0], [95.0, 555.5], [94.0, 566.0], [93.0, 502.0], [99.0, 423.0], [98.0, 581.0], [97.0, 568.5], [96.0, 543.0], [101.0, 448.0], [102.0, 412.0], [100.0, 413.0], [103.0, 423.0], [106.0, 417.5], [105.0, 409.0], [104.0, 518.5], [107.0, 423.0], [109.0, 458.5], [110.0, 455.0], [111.0, 418.0], [108.0, 437.0], [113.0, 427.0], [114.0, 434.5], [115.0, 481.0], [119.0, 400.5], [117.0, 438.5], [116.0, 407.0], [121.0, 408.0], [120.0, 390.0], [122.0, 347.0], [127.0, 381.0], [125.0, 375.0], [124.0, 346.0], [132.0, 136.0], [134.0, 358.5], [129.0, 370.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 134.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 21.75, "minX": 1.79685246E12, "maxY": 97.65, "series": [{"data": [[1.79685252E12, 97.65], [1.79685246E12, 21.75], [1.79685258E12, 74.73333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685258E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 20.916666666666668, "minX": 1.79685246E12, "maxY": 97.65, "series": [{"data": [[1.79685252E12, 97.65], [1.79685246E12, 20.916666666666668], [1.79685258E12, 75.56666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685258E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 20.916666666666668, "minX": 1.79685246E12, "maxY": 97.65, "series": [{"data": [[1.79685252E12, 97.65], [1.79685246E12, 20.916666666666668], [1.79685258E12, 75.56666666666666]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685258E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 20.916666666666668, "minX": 1.79685246E12, "maxY": 97.65, "series": [{"data": [[1.79685252E12, 97.65], [1.79685246E12, 20.916666666666668], [1.79685258E12, 75.56666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685258E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

