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
        data: {"result": {"minY": 22.0, "minX": 0.0, "maxY": 1591.0, "series": [{"data": [[0.0, 22.0], [0.1, 36.0], [0.2, 42.0], [0.3, 48.0], [0.4, 54.0], [0.5, 59.0], [0.6, 67.0], [0.7, 70.0], [0.8, 73.0], [0.9, 79.0], [1.0, 83.0], [1.1, 87.0], [1.2, 91.0], [1.3, 97.0], [1.4, 99.0], [1.5, 105.0], [1.6, 109.0], [1.7, 113.0], [1.8, 118.0], [1.9, 122.0], [2.0, 127.0], [2.1, 133.0], [2.2, 137.0], [2.3, 143.0], [2.4, 147.0], [2.5, 152.0], [2.6, 154.0], [2.7, 161.0], [2.8, 168.0], [2.9, 183.0], [3.0, 198.0], [3.1, 208.0], [3.2, 214.0], [3.3, 217.0], [3.4, 219.0], [3.5, 221.0], [3.6, 225.0], [3.7, 231.0], [3.8, 237.0], [3.9, 248.0], [4.0, 253.0], [4.1, 256.0], [4.2, 260.0], [4.3, 268.0], [4.4, 274.0], [4.5, 276.0], [4.6, 279.0], [4.7, 282.0], [4.8, 290.0], [4.9, 295.0], [5.0, 301.0], [5.1, 310.0], [5.2, 312.0], [5.3, 313.0], [5.4, 315.0], [5.5, 317.0], [5.6, 318.0], [5.7, 319.0], [5.8, 321.0], [5.9, 323.0], [6.0, 324.0], [6.1, 325.0], [6.2, 326.0], [6.3, 328.0], [6.4, 329.0], [6.5, 330.0], [6.6, 331.0], [6.7, 332.0], [6.8, 333.0], [6.9, 333.0], [7.0, 334.0], [7.1, 334.0], [7.2, 335.0], [7.3, 335.0], [7.4, 336.0], [7.5, 337.0], [7.6, 337.0], [7.7, 338.0], [7.8, 338.0], [7.9, 339.0], [8.0, 339.0], [8.1, 339.0], [8.2, 340.0], [8.3, 340.0], [8.4, 341.0], [8.5, 341.0], [8.6, 342.0], [8.7, 342.0], [8.8, 343.0], [8.9, 343.0], [9.0, 344.0], [9.1, 344.0], [9.2, 344.0], [9.3, 345.0], [9.4, 345.0], [9.5, 346.0], [9.6, 346.0], [9.7, 347.0], [9.8, 347.0], [9.9, 348.0], [10.0, 348.0], [10.1, 349.0], [10.2, 349.0], [10.3, 349.0], [10.4, 350.0], [10.5, 351.0], [10.6, 351.0], [10.7, 351.0], [10.8, 352.0], [10.9, 352.0], [11.0, 353.0], [11.1, 354.0], [11.2, 354.0], [11.3, 354.0], [11.4, 355.0], [11.5, 355.0], [11.6, 356.0], [11.7, 356.0], [11.8, 357.0], [11.9, 357.0], [12.0, 358.0], [12.1, 358.0], [12.2, 358.0], [12.3, 359.0], [12.4, 359.0], [12.5, 360.0], [12.6, 360.0], [12.7, 360.0], [12.8, 360.0], [12.9, 361.0], [13.0, 361.0], [13.1, 361.0], [13.2, 362.0], [13.3, 362.0], [13.4, 362.0], [13.5, 362.0], [13.6, 363.0], [13.7, 363.0], [13.8, 364.0], [13.9, 364.0], [14.0, 364.0], [14.1, 365.0], [14.2, 365.0], [14.3, 366.0], [14.4, 366.0], [14.5, 366.0], [14.6, 367.0], [14.7, 367.0], [14.8, 368.0], [14.9, 368.0], [15.0, 368.0], [15.1, 369.0], [15.2, 369.0], [15.3, 369.0], [15.4, 370.0], [15.5, 370.0], [15.6, 370.0], [15.7, 371.0], [15.8, 371.0], [15.9, 371.0], [16.0, 371.0], [16.1, 372.0], [16.2, 372.0], [16.3, 372.0], [16.4, 372.0], [16.5, 373.0], [16.6, 373.0], [16.7, 373.0], [16.8, 374.0], [16.9, 374.0], [17.0, 374.0], [17.1, 375.0], [17.2, 375.0], [17.3, 375.0], [17.4, 376.0], [17.5, 376.0], [17.6, 376.0], [17.7, 377.0], [17.8, 377.0], [17.9, 377.0], [18.0, 378.0], [18.1, 378.0], [18.2, 378.0], [18.3, 378.0], [18.4, 379.0], [18.5, 379.0], [18.6, 379.0], [18.7, 379.0], [18.8, 380.0], [18.9, 380.0], [19.0, 380.0], [19.1, 380.0], [19.2, 381.0], [19.3, 381.0], [19.4, 382.0], [19.5, 382.0], [19.6, 382.0], [19.7, 382.0], [19.8, 383.0], [19.9, 383.0], [20.0, 383.0], [20.1, 383.0], [20.2, 384.0], [20.3, 384.0], [20.4, 384.0], [20.5, 384.0], [20.6, 385.0], [20.7, 385.0], [20.8, 385.0], [20.9, 385.0], [21.0, 386.0], [21.1, 386.0], [21.2, 386.0], [21.3, 386.0], [21.4, 386.0], [21.5, 387.0], [21.6, 387.0], [21.7, 387.0], [21.8, 387.0], [21.9, 388.0], [22.0, 388.0], [22.1, 388.0], [22.2, 388.0], [22.3, 388.0], [22.4, 389.0], [22.5, 389.0], [22.6, 389.0], [22.7, 389.0], [22.8, 389.0], [22.9, 390.0], [23.0, 390.0], [23.1, 390.0], [23.2, 390.0], [23.3, 391.0], [23.4, 391.0], [23.5, 391.0], [23.6, 391.0], [23.7, 391.0], [23.8, 392.0], [23.9, 392.0], [24.0, 392.0], [24.1, 392.0], [24.2, 392.0], [24.3, 393.0], [24.4, 393.0], [24.5, 393.0], [24.6, 393.0], [24.7, 394.0], [24.8, 394.0], [24.9, 394.0], [25.0, 394.0], [25.1, 394.0], [25.2, 395.0], [25.3, 395.0], [25.4, 395.0], [25.5, 395.0], [25.6, 396.0], [25.7, 396.0], [25.8, 396.0], [25.9, 396.0], [26.0, 396.0], [26.1, 397.0], [26.2, 397.0], [26.3, 397.0], [26.4, 397.0], [26.5, 397.0], [26.6, 398.0], [26.7, 398.0], [26.8, 398.0], [26.9, 398.0], [27.0, 399.0], [27.1, 399.0], [27.2, 399.0], [27.3, 399.0], [27.4, 399.0], [27.5, 400.0], [27.6, 400.0], [27.7, 400.0], [27.8, 400.0], [27.9, 401.0], [28.0, 401.0], [28.1, 401.0], [28.2, 401.0], [28.3, 402.0], [28.4, 402.0], [28.5, 402.0], [28.6, 403.0], [28.7, 403.0], [28.8, 403.0], [28.9, 403.0], [29.0, 403.0], [29.1, 404.0], [29.2, 404.0], [29.3, 404.0], [29.4, 404.0], [29.5, 405.0], [29.6, 405.0], [29.7, 405.0], [29.8, 405.0], [29.9, 406.0], [30.0, 406.0], [30.1, 406.0], [30.2, 407.0], [30.3, 407.0], [30.4, 407.0], [30.5, 408.0], [30.6, 408.0], [30.7, 408.0], [30.8, 408.0], [30.9, 409.0], [31.0, 409.0], [31.1, 409.0], [31.2, 409.0], [31.3, 409.0], [31.4, 410.0], [31.5, 410.0], [31.6, 410.0], [31.7, 411.0], [31.8, 411.0], [31.9, 411.0], [32.0, 411.0], [32.1, 412.0], [32.2, 412.0], [32.3, 412.0], [32.4, 413.0], [32.5, 413.0], [32.6, 413.0], [32.7, 413.0], [32.8, 414.0], [32.9, 414.0], [33.0, 414.0], [33.1, 415.0], [33.2, 415.0], [33.3, 415.0], [33.4, 416.0], [33.5, 416.0], [33.6, 416.0], [33.7, 416.0], [33.8, 417.0], [33.9, 417.0], [34.0, 417.0], [34.1, 418.0], [34.2, 418.0], [34.3, 418.0], [34.4, 418.0], [34.5, 419.0], [34.6, 419.0], [34.7, 419.0], [34.8, 420.0], [34.9, 420.0], [35.0, 420.0], [35.1, 421.0], [35.2, 421.0], [35.3, 421.0], [35.4, 421.0], [35.5, 422.0], [35.6, 422.0], [35.7, 422.0], [35.8, 423.0], [35.9, 423.0], [36.0, 423.0], [36.1, 424.0], [36.2, 424.0], [36.3, 425.0], [36.4, 425.0], [36.5, 426.0], [36.6, 426.0], [36.7, 427.0], [36.8, 427.0], [36.9, 427.0], [37.0, 427.0], [37.1, 427.0], [37.2, 428.0], [37.3, 428.0], [37.4, 428.0], [37.5, 429.0], [37.6, 429.0], [37.7, 429.0], [37.8, 429.0], [37.9, 430.0], [38.0, 430.0], [38.1, 430.0], [38.2, 431.0], [38.3, 431.0], [38.4, 431.0], [38.5, 432.0], [38.6, 432.0], [38.7, 432.0], [38.8, 432.0], [38.9, 433.0], [39.0, 433.0], [39.1, 433.0], [39.2, 433.0], [39.3, 434.0], [39.4, 434.0], [39.5, 434.0], [39.6, 435.0], [39.7, 435.0], [39.8, 435.0], [39.9, 435.0], [40.0, 436.0], [40.1, 436.0], [40.2, 436.0], [40.3, 437.0], [40.4, 437.0], [40.5, 437.0], [40.6, 437.0], [40.7, 438.0], [40.8, 438.0], [40.9, 439.0], [41.0, 439.0], [41.1, 439.0], [41.2, 440.0], [41.3, 440.0], [41.4, 440.0], [41.5, 441.0], [41.6, 441.0], [41.7, 441.0], [41.8, 442.0], [41.9, 442.0], [42.0, 442.0], [42.1, 442.0], [42.2, 443.0], [42.3, 443.0], [42.4, 443.0], [42.5, 444.0], [42.6, 444.0], [42.7, 444.0], [42.8, 445.0], [42.9, 445.0], [43.0, 445.0], [43.1, 446.0], [43.2, 446.0], [43.3, 446.0], [43.4, 447.0], [43.5, 448.0], [43.6, 448.0], [43.7, 448.0], [43.8, 449.0], [43.9, 449.0], [44.0, 449.0], [44.1, 450.0], [44.2, 450.0], [44.3, 450.0], [44.4, 451.0], [44.5, 451.0], [44.6, 452.0], [44.7, 452.0], [44.8, 452.0], [44.9, 453.0], [45.0, 453.0], [45.1, 453.0], [45.2, 454.0], [45.3, 454.0], [45.4, 455.0], [45.5, 455.0], [45.6, 456.0], [45.7, 456.0], [45.8, 457.0], [45.9, 457.0], [46.0, 457.0], [46.1, 458.0], [46.2, 458.0], [46.3, 459.0], [46.4, 459.0], [46.5, 459.0], [46.6, 460.0], [46.7, 460.0], [46.8, 461.0], [46.9, 461.0], [47.0, 462.0], [47.1, 462.0], [47.2, 463.0], [47.3, 463.0], [47.4, 463.0], [47.5, 464.0], [47.6, 464.0], [47.7, 464.0], [47.8, 465.0], [47.9, 466.0], [48.0, 466.0], [48.1, 466.0], [48.2, 467.0], [48.3, 467.0], [48.4, 468.0], [48.5, 468.0], [48.6, 469.0], [48.7, 469.0], [48.8, 470.0], [48.9, 470.0], [49.0, 471.0], [49.1, 471.0], [49.2, 471.0], [49.3, 472.0], [49.4, 473.0], [49.5, 473.0], [49.6, 474.0], [49.7, 474.0], [49.8, 475.0], [49.9, 475.0], [50.0, 476.0], [50.1, 476.0], [50.2, 477.0], [50.3, 477.0], [50.4, 478.0], [50.5, 479.0], [50.6, 479.0], [50.7, 480.0], [50.8, 481.0], [50.9, 481.0], [51.0, 482.0], [51.1, 482.0], [51.2, 483.0], [51.3, 483.0], [51.4, 484.0], [51.5, 484.0], [51.6, 485.0], [51.7, 486.0], [51.8, 487.0], [51.9, 487.0], [52.0, 488.0], [52.1, 489.0], [52.2, 489.0], [52.3, 490.0], [52.4, 490.0], [52.5, 491.0], [52.6, 491.0], [52.7, 492.0], [52.8, 492.0], [52.9, 493.0], [53.0, 493.0], [53.1, 494.0], [53.2, 494.0], [53.3, 495.0], [53.4, 495.0], [53.5, 496.0], [53.6, 497.0], [53.7, 497.0], [53.8, 497.0], [53.9, 498.0], [54.0, 498.0], [54.1, 499.0], [54.2, 499.0], [54.3, 500.0], [54.4, 500.0], [54.5, 501.0], [54.6, 502.0], [54.7, 502.0], [54.8, 503.0], [54.9, 503.0], [55.0, 504.0], [55.1, 504.0], [55.2, 504.0], [55.3, 505.0], [55.4, 505.0], [55.5, 506.0], [55.6, 506.0], [55.7, 506.0], [55.8, 507.0], [55.9, 507.0], [56.0, 507.0], [56.1, 508.0], [56.2, 508.0], [56.3, 508.0], [56.4, 509.0], [56.5, 509.0], [56.6, 509.0], [56.7, 510.0], [56.8, 510.0], [56.9, 511.0], [57.0, 511.0], [57.1, 512.0], [57.2, 513.0], [57.3, 513.0], [57.4, 513.0], [57.5, 514.0], [57.6, 514.0], [57.7, 515.0], [57.8, 515.0], [57.9, 516.0], [58.0, 516.0], [58.1, 517.0], [58.2, 517.0], [58.3, 518.0], [58.4, 518.0], [58.5, 519.0], [58.6, 519.0], [58.7, 520.0], [58.8, 520.0], [58.9, 520.0], [59.0, 521.0], [59.1, 521.0], [59.2, 522.0], [59.3, 522.0], [59.4, 523.0], [59.5, 523.0], [59.6, 524.0], [59.7, 524.0], [59.8, 525.0], [59.9, 525.0], [60.0, 526.0], [60.1, 526.0], [60.2, 527.0], [60.3, 527.0], [60.4, 528.0], [60.5, 528.0], [60.6, 528.0], [60.7, 529.0], [60.8, 529.0], [60.9, 530.0], [61.0, 530.0], [61.1, 531.0], [61.2, 531.0], [61.3, 531.0], [61.4, 531.0], [61.5, 532.0], [61.6, 533.0], [61.7, 533.0], [61.8, 534.0], [61.9, 534.0], [62.0, 534.0], [62.1, 535.0], [62.2, 535.0], [62.3, 535.0], [62.4, 536.0], [62.5, 536.0], [62.6, 536.0], [62.7, 537.0], [62.8, 538.0], [62.9, 538.0], [63.0, 539.0], [63.1, 539.0], [63.2, 540.0], [63.3, 540.0], [63.4, 541.0], [63.5, 541.0], [63.6, 542.0], [63.7, 542.0], [63.8, 542.0], [63.9, 543.0], [64.0, 543.0], [64.1, 544.0], [64.2, 544.0], [64.3, 545.0], [64.4, 545.0], [64.5, 546.0], [64.6, 546.0], [64.7, 547.0], [64.8, 547.0], [64.9, 547.0], [65.0, 548.0], [65.1, 548.0], [65.2, 549.0], [65.3, 549.0], [65.4, 549.0], [65.5, 550.0], [65.6, 550.0], [65.7, 551.0], [65.8, 551.0], [65.9, 551.0], [66.0, 552.0], [66.1, 552.0], [66.2, 553.0], [66.3, 553.0], [66.4, 553.0], [66.5, 554.0], [66.6, 554.0], [66.7, 554.0], [66.8, 555.0], [66.9, 555.0], [67.0, 556.0], [67.1, 556.0], [67.2, 556.0], [67.3, 557.0], [67.4, 557.0], [67.5, 557.0], [67.6, 558.0], [67.7, 558.0], [67.8, 559.0], [67.9, 559.0], [68.0, 560.0], [68.1, 560.0], [68.2, 560.0], [68.3, 561.0], [68.4, 561.0], [68.5, 562.0], [68.6, 562.0], [68.7, 562.0], [68.8, 563.0], [68.9, 564.0], [69.0, 564.0], [69.1, 564.0], [69.2, 565.0], [69.3, 565.0], [69.4, 566.0], [69.5, 566.0], [69.6, 567.0], [69.7, 567.0], [69.8, 568.0], [69.9, 568.0], [70.0, 569.0], [70.1, 569.0], [70.2, 570.0], [70.3, 570.0], [70.4, 570.0], [70.5, 571.0], [70.6, 571.0], [70.7, 571.0], [70.8, 572.0], [70.9, 572.0], [71.0, 573.0], [71.1, 573.0], [71.2, 573.0], [71.3, 574.0], [71.4, 575.0], [71.5, 575.0], [71.6, 576.0], [71.7, 577.0], [71.8, 577.0], [71.9, 578.0], [72.0, 578.0], [72.1, 579.0], [72.2, 579.0], [72.3, 580.0], [72.4, 581.0], [72.5, 581.0], [72.6, 581.0], [72.7, 582.0], [72.8, 583.0], [72.9, 583.0], [73.0, 584.0], [73.1, 584.0], [73.2, 585.0], [73.3, 585.0], [73.4, 586.0], [73.5, 586.0], [73.6, 586.0], [73.7, 587.0], [73.8, 587.0], [73.9, 587.0], [74.0, 588.0], [74.1, 588.0], [74.2, 589.0], [74.3, 589.0], [74.4, 590.0], [74.5, 590.0], [74.6, 591.0], [74.7, 591.0], [74.8, 592.0], [74.9, 592.0], [75.0, 593.0], [75.1, 593.0], [75.2, 593.0], [75.3, 594.0], [75.4, 594.0], [75.5, 594.0], [75.6, 595.0], [75.7, 596.0], [75.8, 596.0], [75.9, 597.0], [76.0, 597.0], [76.1, 598.0], [76.2, 598.0], [76.3, 599.0], [76.4, 599.0], [76.5, 600.0], [76.6, 600.0], [76.7, 601.0], [76.8, 602.0], [76.9, 602.0], [77.0, 603.0], [77.1, 604.0], [77.2, 604.0], [77.3, 605.0], [77.4, 605.0], [77.5, 606.0], [77.6, 606.0], [77.7, 607.0], [77.8, 608.0], [77.9, 609.0], [78.0, 610.0], [78.1, 611.0], [78.2, 611.0], [78.3, 612.0], [78.4, 613.0], [78.5, 614.0], [78.6, 614.0], [78.7, 615.0], [78.8, 615.0], [78.9, 616.0], [79.0, 616.0], [79.1, 617.0], [79.2, 617.0], [79.3, 618.0], [79.4, 618.0], [79.5, 619.0], [79.6, 620.0], [79.7, 620.0], [79.8, 621.0], [79.9, 621.0], [80.0, 622.0], [80.1, 623.0], [80.2, 624.0], [80.3, 625.0], [80.4, 625.0], [80.5, 626.0], [80.6, 627.0], [80.7, 627.0], [80.8, 629.0], [80.9, 630.0], [81.0, 630.0], [81.1, 631.0], [81.2, 632.0], [81.3, 633.0], [81.4, 633.0], [81.5, 635.0], [81.6, 636.0], [81.7, 637.0], [81.8, 639.0], [81.9, 640.0], [82.0, 640.0], [82.1, 641.0], [82.2, 643.0], [82.3, 644.0], [82.4, 645.0], [82.5, 645.0], [82.6, 646.0], [82.7, 647.0], [82.8, 648.0], [82.9, 649.0], [83.0, 651.0], [83.1, 652.0], [83.2, 653.0], [83.3, 655.0], [83.4, 656.0], [83.5, 657.0], [83.6, 658.0], [83.7, 659.0], [83.8, 660.0], [83.9, 661.0], [84.0, 662.0], [84.1, 663.0], [84.2, 664.0], [84.3, 665.0], [84.4, 666.0], [84.5, 667.0], [84.6, 668.0], [84.7, 669.0], [84.8, 670.0], [84.9, 671.0], [85.0, 673.0], [85.1, 673.0], [85.2, 674.0], [85.3, 676.0], [85.4, 677.0], [85.5, 678.0], [85.6, 679.0], [85.7, 680.0], [85.8, 681.0], [85.9, 682.0], [86.0, 684.0], [86.1, 685.0], [86.2, 686.0], [86.3, 687.0], [86.4, 688.0], [86.5, 690.0], [86.6, 691.0], [86.7, 692.0], [86.8, 692.0], [86.9, 693.0], [87.0, 694.0], [87.1, 695.0], [87.2, 696.0], [87.3, 697.0], [87.4, 698.0], [87.5, 698.0], [87.6, 699.0], [87.7, 700.0], [87.8, 701.0], [87.9, 702.0], [88.0, 703.0], [88.1, 703.0], [88.2, 705.0], [88.3, 707.0], [88.4, 708.0], [88.5, 710.0], [88.6, 711.0], [88.7, 713.0], [88.8, 715.0], [88.9, 717.0], [89.0, 718.0], [89.1, 719.0], [89.2, 721.0], [89.3, 723.0], [89.4, 726.0], [89.5, 728.0], [89.6, 729.0], [89.7, 730.0], [89.8, 732.0], [89.9, 734.0], [90.0, 735.0], [90.1, 736.0], [90.2, 739.0], [90.3, 739.0], [90.4, 741.0], [90.5, 743.0], [90.6, 745.0], [90.7, 747.0], [90.8, 749.0], [90.9, 750.0], [91.0, 752.0], [91.1, 754.0], [91.2, 756.0], [91.3, 757.0], [91.4, 758.0], [91.5, 759.0], [91.6, 761.0], [91.7, 763.0], [91.8, 764.0], [91.9, 765.0], [92.0, 767.0], [92.1, 769.0], [92.2, 770.0], [92.3, 772.0], [92.4, 773.0], [92.5, 776.0], [92.6, 778.0], [92.7, 779.0], [92.8, 780.0], [92.9, 782.0], [93.0, 784.0], [93.1, 787.0], [93.2, 788.0], [93.3, 790.0], [93.4, 793.0], [93.5, 795.0], [93.6, 797.0], [93.7, 800.0], [93.8, 802.0], [93.9, 805.0], [94.0, 807.0], [94.1, 811.0], [94.2, 815.0], [94.3, 817.0], [94.4, 818.0], [94.5, 822.0], [94.6, 825.0], [94.7, 826.0], [94.8, 831.0], [94.9, 835.0], [95.0, 837.0], [95.1, 840.0], [95.2, 842.0], [95.3, 845.0], [95.4, 849.0], [95.5, 853.0], [95.6, 856.0], [95.7, 860.0], [95.8, 864.0], [95.9, 866.0], [96.0, 872.0], [96.1, 874.0], [96.2, 877.0], [96.3, 884.0], [96.4, 886.0], [96.5, 890.0], [96.6, 892.0], [96.7, 895.0], [96.8, 899.0], [96.9, 901.0], [97.0, 903.0], [97.1, 906.0], [97.2, 913.0], [97.3, 920.0], [97.4, 930.0], [97.5, 937.0], [97.6, 945.0], [97.7, 946.0], [97.8, 949.0], [97.9, 953.0], [98.0, 959.0], [98.1, 967.0], [98.2, 975.0], [98.3, 981.0], [98.4, 986.0], [98.5, 990.0], [98.6, 997.0], [98.7, 1011.0], [98.8, 1027.0], [98.9, 1047.0], [99.0, 1073.0], [99.1, 1096.0], [99.2, 1118.0], [99.3, 1141.0], [99.4, 1155.0], [99.5, 1177.0], [99.6, 1191.0], [99.7, 1220.0], [99.8, 1253.0], [99.9, 1289.0], [100.0, 1591.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 3039.0, "series": [{"data": [[0.0, 159.0], [600.0, 1263.0], [700.0, 688.0], [200.0, 221.0], [800.0, 359.0], [900.0, 203.0], [1000.0, 53.0], [1100.0, 62.0], [300.0, 2550.0], [1200.0, 29.0], [1300.0, 4.0], [1400.0, 5.0], [1500.0, 2.0], [400.0, 3039.0], [100.0, 184.0], [500.0, 2524.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1500.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6173.0, "series": [{"data": [[0.0, 6173.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5170.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 2.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 14.558441558441562, "minX": 1.79684334E12, "maxY": 49.76392368471766, "series": [{"data": [[1.79684346E12, 49.76392368471766], [1.79684334E12, 14.558441558441562], [1.7968434E12, 48.57301641586868]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684346E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 81.24137931034483, "minX": 1.0, "maxY": 825.0, "series": [{"data": [[2.0, 776.0], [3.0, 786.0], [4.0, 791.0], [5.0, 804.0], [6.0, 812.0], [7.0, 825.0], [8.0, 480.0], [9.0, 175.37499999999997], [10.0, 81.24137931034483], [11.0, 140.33333333333334], [12.0, 123.79310344827586], [13.0, 120.52380952380952], [14.0, 266.6923076923077], [15.0, 149.12903225806448], [16.0, 123.83870967741936], [17.0, 139.17241379310346], [18.0, 150.10344827586206], [19.0, 163.38461538461536], [20.0, 218.07692307692307], [21.0, 405.5555555555556], [22.0, 400.49999999999994], [23.0, 237.58620689655177], [24.0, 230.3548387096774], [25.0, 184.51724137931035], [26.0, 301.3636363636364], [27.0, 435.91666666666663], [28.0, 431.14285714285717], [29.0, 323.90909090909093], [30.0, 254.6923076923077], [31.0, 263.2758620689655], [32.0, 237.1290322580645], [33.0, 311.6875], [34.0, 451.38461538461536], [35.0, 370.35897435897436], [36.0, 295.76000000000005], [37.0, 324.09090909090907], [38.0, 350.6], [39.0, 373.07142857142856], [40.0, 524.7777777777778], [41.0, 611.5625], [42.0, 558.2399999999999], [43.0, 369.391304347826], [44.0, 447.75], [45.0, 456.27777777777777], [46.0, 571.4], [47.0, 613.0588235294117], [48.0, 625.7727272727271], [49.0, 467.40000000000003], [50.0, 525.9528193325664], [1.0, 765.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.194270603790144, 507.7630674305877]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 898.3333333333334, "minX": 1.79684334E12, "maxY": 798122.4, "series": [{"data": [[1.79684346E12, 708186.9666666667], [1.79684334E12, 42033.8], [1.7968434E12, 798122.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684346E12, 15134.583333333334], [1.79684334E12, 898.3333333333334], [1.7968434E12, 17056.666666666668]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684346E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 129.41233766233768, "minX": 1.79684334E12, "maxY": 542.8968972827124, "series": [{"data": [[1.79684346E12, 542.8968972827124], [1.79684334E12, 129.41233766233768], [1.7968434E12, 496.51521887824896]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684346E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 129.3376623376624, "minX": 1.79684334E12, "maxY": 542.8889959529799, "series": [{"data": [[1.79684346E12, 542.8889959529799], [1.79684334E12, 129.3376623376624], [1.7968434E12, 496.4890560875519]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684346E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 2.0098284833301223, "minX": 1.79684334E12, "maxY": 11.49025974025974, "series": [{"data": [[1.79684346E12, 2.0098284833301223], [1.79684334E12, 11.49025974025974], [1.7968434E12, 2.503248974008207]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684346E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 22.0, "minX": 1.79684334E12, "maxY": 1591.0, "series": [{"data": [[1.79684346E12, 1591.0], [1.79684334E12, 693.0], [1.7968434E12, 1343.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684346E12, 758.0], [1.79684334E12, 253.4000000000001], [1.7968434E12, 718.1000000000004]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684346E12, 1027.300000000001], [1.79684334E12, 646.5500000000002], [1.7968434E12, 1124.5100000000002]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684346E12, 852.0], [1.79684334E12, 364.75000000000006], [1.7968434E12, 823.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684346E12, 276.0], [1.79684334E12, 22.0], [1.7968434E12, 107.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684346E12, 517.0], [1.79684334E12, 98.5], [1.7968434E12, 451.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684346E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 97.0, "minX": 34.0, "maxY": 1171.0, "series": [{"data": [[34.0, 875.5], [36.0, 1103.0], [49.0, 1171.0], [51.0, 818.0], [52.0, 858.5], [53.0, 1141.0], [54.0, 601.5], [56.0, 652.5], [61.0, 893.0], [60.0, 605.0], [63.0, 450.0], [67.0, 689.0], [66.0, 755.5], [64.0, 647.0], [68.0, 517.0], [69.0, 605.0], [72.0, 717.5], [75.0, 560.5], [83.0, 573.0], [81.0, 579.5], [82.0, 661.5], [80.0, 559.0], [87.0, 656.0], [85.0, 594.0], [84.0, 602.0], [90.0, 424.0], [91.0, 540.0], [89.0, 646.0], [92.0, 493.5], [95.0, 565.5], [93.0, 579.0], [99.0, 378.0], [97.0, 443.0], [96.0, 438.5], [98.0, 456.0], [103.0, 433.0], [100.0, 534.5], [102.0, 431.5], [101.0, 491.0], [105.0, 440.0], [106.0, 503.0], [104.0, 474.0], [107.0, 435.0], [108.0, 415.0], [111.0, 431.0], [115.0, 424.0], [114.0, 451.5], [113.0, 403.0], [112.0, 423.0], [119.0, 97.0], [116.0, 405.0], [118.0, 396.0], [117.0, 412.0], [123.0, 383.0], [122.0, 420.5], [120.0, 415.5], [126.0, 357.0], [127.0, 354.0], [135.0, 364.0], [132.0, 403.5], [139.0, 352.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 139.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 97.0, "minX": 34.0, "maxY": 1171.0, "series": [{"data": [[34.0, 875.5], [36.0, 1103.0], [49.0, 1171.0], [51.0, 818.0], [52.0, 858.5], [53.0, 1141.0], [54.0, 601.5], [56.0, 652.5], [61.0, 893.0], [60.0, 605.0], [63.0, 450.0], [67.0, 689.0], [66.0, 755.5], [64.0, 647.0], [68.0, 517.0], [69.0, 605.0], [72.0, 717.5], [75.0, 560.5], [83.0, 573.0], [81.0, 579.5], [82.0, 661.5], [80.0, 559.0], [87.0, 656.0], [85.0, 594.0], [84.0, 602.0], [90.0, 424.0], [91.0, 540.0], [89.0, 646.0], [92.0, 493.5], [95.0, 565.5], [93.0, 579.0], [99.0, 378.0], [97.0, 443.0], [96.0, 438.5], [98.0, 456.0], [103.0, 433.0], [100.0, 534.5], [102.0, 431.5], [101.0, 491.0], [105.0, 440.0], [106.0, 503.0], [104.0, 474.0], [107.0, 435.0], [108.0, 415.0], [111.0, 431.0], [115.0, 424.0], [114.0, 451.5], [113.0, 403.0], [112.0, 423.0], [119.0, 97.0], [116.0, 405.0], [118.0, 396.0], [117.0, 412.0], [123.0, 383.0], [122.0, 420.5], [120.0, 415.5], [126.0, 357.0], [127.0, 354.0], [135.0, 364.0], [132.0, 403.5], [139.0, 352.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 139.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 5.5, "minX": 1.79684334E12, "maxY": 97.93333333333334, "series": [{"data": [[1.79684346E12, 85.65], [1.79684334E12, 5.5], [1.7968434E12, 97.93333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684346E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 5.133333333333334, "minX": 1.79684334E12, "maxY": 97.46666666666667, "series": [{"data": [[1.79684346E12, 86.48333333333333], [1.79684334E12, 5.133333333333334], [1.7968434E12, 97.46666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684346E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 5.133333333333334, "minX": 1.79684334E12, "maxY": 97.46666666666667, "series": [{"data": [[1.79684346E12, 86.48333333333333], [1.79684334E12, 5.133333333333334], [1.7968434E12, 97.46666666666667]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684346E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 5.133333333333334, "minX": 1.79684334E12, "maxY": 97.46666666666667, "series": [{"data": [[1.79684346E12, 86.48333333333333], [1.79684334E12, 5.133333333333334], [1.7968434E12, 97.46666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684346E12, "title": "Total Transactions Per Second"}},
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

