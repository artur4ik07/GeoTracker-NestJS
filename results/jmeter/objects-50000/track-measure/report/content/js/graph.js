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
        data: {"result": {"minY": 24.0, "minX": 0.0, "maxY": 1568.0, "series": [{"data": [[0.0, 24.0], [0.1, 36.0], [0.2, 47.0], [0.3, 53.0], [0.4, 60.0], [0.5, 69.0], [0.6, 78.0], [0.7, 85.0], [0.8, 101.0], [0.9, 114.0], [1.0, 126.0], [1.1, 134.0], [1.2, 139.0], [1.3, 142.0], [1.4, 146.0], [1.5, 150.0], [1.6, 153.0], [1.7, 157.0], [1.8, 160.0], [1.9, 164.0], [2.0, 167.0], [2.1, 173.0], [2.2, 181.0], [2.3, 188.0], [2.4, 197.0], [2.5, 215.0], [2.6, 224.0], [2.7, 232.0], [2.8, 244.0], [2.9, 249.0], [3.0, 252.0], [3.1, 255.0], [3.2, 260.0], [3.3, 267.0], [3.4, 273.0], [3.5, 279.0], [3.6, 281.0], [3.7, 287.0], [3.8, 291.0], [3.9, 296.0], [4.0, 300.0], [4.1, 304.0], [4.2, 307.0], [4.3, 311.0], [4.4, 313.0], [4.5, 316.0], [4.6, 318.0], [4.7, 320.0], [4.8, 321.0], [4.9, 322.0], [5.0, 323.0], [5.1, 323.0], [5.2, 324.0], [5.3, 326.0], [5.4, 326.0], [5.5, 326.0], [5.6, 327.0], [5.7, 328.0], [5.8, 329.0], [5.9, 329.0], [6.0, 329.0], [6.1, 330.0], [6.2, 330.0], [6.3, 331.0], [6.4, 331.0], [6.5, 332.0], [6.6, 332.0], [6.7, 333.0], [6.8, 333.0], [6.9, 334.0], [7.0, 334.0], [7.1, 335.0], [7.2, 335.0], [7.3, 336.0], [7.4, 337.0], [7.5, 337.0], [7.6, 338.0], [7.7, 339.0], [7.8, 339.0], [7.9, 340.0], [8.0, 340.0], [8.1, 341.0], [8.2, 341.0], [8.3, 342.0], [8.4, 343.0], [8.5, 343.0], [8.6, 344.0], [8.7, 344.0], [8.8, 344.0], [8.9, 345.0], [9.0, 345.0], [9.1, 346.0], [9.2, 346.0], [9.3, 346.0], [9.4, 347.0], [9.5, 347.0], [9.6, 348.0], [9.7, 348.0], [9.8, 348.0], [9.9, 349.0], [10.0, 349.0], [10.1, 350.0], [10.2, 350.0], [10.3, 350.0], [10.4, 351.0], [10.5, 351.0], [10.6, 351.0], [10.7, 352.0], [10.8, 352.0], [10.9, 352.0], [11.0, 353.0], [11.1, 353.0], [11.2, 353.0], [11.3, 354.0], [11.4, 354.0], [11.5, 354.0], [11.6, 355.0], [11.7, 355.0], [11.8, 355.0], [11.9, 355.0], [12.0, 356.0], [12.1, 356.0], [12.2, 356.0], [12.3, 356.0], [12.4, 357.0], [12.5, 357.0], [12.6, 358.0], [12.7, 358.0], [12.8, 358.0], [12.9, 358.0], [13.0, 359.0], [13.1, 359.0], [13.2, 359.0], [13.3, 360.0], [13.4, 360.0], [13.5, 360.0], [13.6, 361.0], [13.7, 361.0], [13.8, 361.0], [13.9, 362.0], [14.0, 362.0], [14.1, 362.0], [14.2, 363.0], [14.3, 363.0], [14.4, 363.0], [14.5, 364.0], [14.6, 364.0], [14.7, 364.0], [14.8, 365.0], [14.9, 365.0], [15.0, 366.0], [15.1, 366.0], [15.2, 366.0], [15.3, 366.0], [15.4, 367.0], [15.5, 367.0], [15.6, 367.0], [15.7, 368.0], [15.8, 368.0], [15.9, 368.0], [16.0, 368.0], [16.1, 368.0], [16.2, 369.0], [16.3, 369.0], [16.4, 369.0], [16.5, 369.0], [16.6, 370.0], [16.7, 370.0], [16.8, 370.0], [16.9, 370.0], [17.0, 371.0], [17.1, 371.0], [17.2, 371.0], [17.3, 371.0], [17.4, 372.0], [17.5, 372.0], [17.6, 372.0], [17.7, 372.0], [17.8, 372.0], [17.9, 373.0], [18.0, 373.0], [18.1, 373.0], [18.2, 373.0], [18.3, 374.0], [18.4, 374.0], [18.5, 374.0], [18.6, 374.0], [18.7, 374.0], [18.8, 375.0], [18.9, 375.0], [19.0, 375.0], [19.1, 375.0], [19.2, 375.0], [19.3, 376.0], [19.4, 376.0], [19.5, 376.0], [19.6, 376.0], [19.7, 377.0], [19.8, 377.0], [19.9, 377.0], [20.0, 377.0], [20.1, 378.0], [20.2, 378.0], [20.3, 378.0], [20.4, 378.0], [20.5, 379.0], [20.6, 379.0], [20.7, 379.0], [20.8, 379.0], [20.9, 380.0], [21.0, 380.0], [21.1, 380.0], [21.2, 380.0], [21.3, 380.0], [21.4, 381.0], [21.5, 381.0], [21.6, 381.0], [21.7, 381.0], [21.8, 382.0], [21.9, 382.0], [22.0, 382.0], [22.1, 382.0], [22.2, 382.0], [22.3, 383.0], [22.4, 383.0], [22.5, 383.0], [22.6, 383.0], [22.7, 383.0], [22.8, 384.0], [22.9, 384.0], [23.0, 384.0], [23.1, 384.0], [23.2, 384.0], [23.3, 384.0], [23.4, 385.0], [23.5, 385.0], [23.6, 385.0], [23.7, 385.0], [23.8, 385.0], [23.9, 386.0], [24.0, 386.0], [24.1, 386.0], [24.2, 386.0], [24.3, 386.0], [24.4, 387.0], [24.5, 387.0], [24.6, 387.0], [24.7, 387.0], [24.8, 387.0], [24.9, 387.0], [25.0, 388.0], [25.1, 388.0], [25.2, 388.0], [25.3, 388.0], [25.4, 388.0], [25.5, 388.0], [25.6, 389.0], [25.7, 389.0], [25.8, 389.0], [25.9, 389.0], [26.0, 389.0], [26.1, 390.0], [26.2, 390.0], [26.3, 390.0], [26.4, 390.0], [26.5, 390.0], [26.6, 390.0], [26.7, 390.0], [26.8, 391.0], [26.9, 391.0], [27.0, 391.0], [27.1, 391.0], [27.2, 392.0], [27.3, 392.0], [27.4, 392.0], [27.5, 392.0], [27.6, 392.0], [27.7, 393.0], [27.8, 393.0], [27.9, 393.0], [28.0, 393.0], [28.1, 393.0], [28.2, 393.0], [28.3, 394.0], [28.4, 394.0], [28.5, 394.0], [28.6, 394.0], [28.7, 394.0], [28.8, 395.0], [28.9, 395.0], [29.0, 395.0], [29.1, 395.0], [29.2, 395.0], [29.3, 396.0], [29.4, 396.0], [29.5, 396.0], [29.6, 396.0], [29.7, 396.0], [29.8, 397.0], [29.9, 397.0], [30.0, 397.0], [30.1, 397.0], [30.2, 397.0], [30.3, 397.0], [30.4, 398.0], [30.5, 398.0], [30.6, 398.0], [30.7, 398.0], [30.8, 399.0], [30.9, 399.0], [31.0, 399.0], [31.1, 399.0], [31.2, 400.0], [31.3, 400.0], [31.4, 400.0], [31.5, 400.0], [31.6, 400.0], [31.7, 401.0], [31.8, 401.0], [31.9, 401.0], [32.0, 401.0], [32.1, 402.0], [32.2, 402.0], [32.3, 402.0], [32.4, 402.0], [32.5, 403.0], [32.6, 403.0], [32.7, 403.0], [32.8, 403.0], [32.9, 404.0], [33.0, 404.0], [33.1, 404.0], [33.2, 404.0], [33.3, 404.0], [33.4, 405.0], [33.5, 405.0], [33.6, 405.0], [33.7, 405.0], [33.8, 406.0], [33.9, 406.0], [34.0, 406.0], [34.1, 406.0], [34.2, 407.0], [34.3, 407.0], [34.4, 407.0], [34.5, 407.0], [34.6, 407.0], [34.7, 408.0], [34.8, 408.0], [34.9, 408.0], [35.0, 408.0], [35.1, 408.0], [35.2, 409.0], [35.3, 409.0], [35.4, 409.0], [35.5, 409.0], [35.6, 410.0], [35.7, 410.0], [35.8, 410.0], [35.9, 410.0], [36.0, 411.0], [36.1, 411.0], [36.2, 411.0], [36.3, 411.0], [36.4, 411.0], [36.5, 412.0], [36.6, 412.0], [36.7, 412.0], [36.8, 412.0], [36.9, 413.0], [37.0, 413.0], [37.1, 413.0], [37.2, 413.0], [37.3, 413.0], [37.4, 414.0], [37.5, 414.0], [37.6, 414.0], [37.7, 414.0], [37.8, 414.0], [37.9, 415.0], [38.0, 415.0], [38.1, 415.0], [38.2, 415.0], [38.3, 416.0], [38.4, 416.0], [38.5, 416.0], [38.6, 416.0], [38.7, 416.0], [38.8, 417.0], [38.9, 417.0], [39.0, 417.0], [39.1, 418.0], [39.2, 418.0], [39.3, 418.0], [39.4, 418.0], [39.5, 419.0], [39.6, 419.0], [39.7, 419.0], [39.8, 420.0], [39.9, 420.0], [40.0, 420.0], [40.1, 420.0], [40.2, 420.0], [40.3, 421.0], [40.4, 421.0], [40.5, 421.0], [40.6, 422.0], [40.7, 422.0], [40.8, 422.0], [40.9, 423.0], [41.0, 423.0], [41.1, 423.0], [41.2, 424.0], [41.3, 424.0], [41.4, 425.0], [41.5, 425.0], [41.6, 425.0], [41.7, 426.0], [41.8, 426.0], [41.9, 426.0], [42.0, 426.0], [42.1, 427.0], [42.2, 427.0], [42.3, 428.0], [42.4, 428.0], [42.5, 428.0], [42.6, 428.0], [42.7, 429.0], [42.8, 429.0], [42.9, 430.0], [43.0, 431.0], [43.1, 431.0], [43.2, 431.0], [43.3, 432.0], [43.4, 432.0], [43.5, 432.0], [43.6, 432.0], [43.7, 433.0], [43.8, 433.0], [43.9, 433.0], [44.0, 434.0], [44.1, 434.0], [44.2, 435.0], [44.3, 435.0], [44.4, 435.0], [44.5, 436.0], [44.6, 436.0], [44.7, 436.0], [44.8, 437.0], [44.9, 437.0], [45.0, 438.0], [45.1, 438.0], [45.2, 438.0], [45.3, 439.0], [45.4, 439.0], [45.5, 440.0], [45.6, 440.0], [45.7, 441.0], [45.8, 441.0], [45.9, 442.0], [46.0, 442.0], [46.1, 443.0], [46.2, 443.0], [46.3, 444.0], [46.4, 444.0], [46.5, 444.0], [46.6, 445.0], [46.7, 445.0], [46.8, 446.0], [46.9, 446.0], [47.0, 447.0], [47.1, 447.0], [47.2, 447.0], [47.3, 448.0], [47.4, 448.0], [47.5, 449.0], [47.6, 449.0], [47.7, 450.0], [47.8, 450.0], [47.9, 451.0], [48.0, 451.0], [48.1, 451.0], [48.2, 452.0], [48.3, 452.0], [48.4, 453.0], [48.5, 453.0], [48.6, 454.0], [48.7, 454.0], [48.8, 454.0], [48.9, 455.0], [49.0, 455.0], [49.1, 455.0], [49.2, 456.0], [49.3, 457.0], [49.4, 457.0], [49.5, 458.0], [49.6, 458.0], [49.7, 459.0], [49.8, 459.0], [49.9, 460.0], [50.0, 460.0], [50.1, 461.0], [50.2, 461.0], [50.3, 462.0], [50.4, 462.0], [50.5, 463.0], [50.6, 463.0], [50.7, 464.0], [50.8, 464.0], [50.9, 465.0], [51.0, 465.0], [51.1, 466.0], [51.2, 466.0], [51.3, 467.0], [51.4, 468.0], [51.5, 469.0], [51.6, 469.0], [51.7, 470.0], [51.8, 471.0], [51.9, 471.0], [52.0, 472.0], [52.1, 473.0], [52.2, 473.0], [52.3, 474.0], [52.4, 474.0], [52.5, 475.0], [52.6, 476.0], [52.7, 476.0], [52.8, 477.0], [52.9, 477.0], [53.0, 478.0], [53.1, 478.0], [53.2, 478.0], [53.3, 479.0], [53.4, 480.0], [53.5, 480.0], [53.6, 481.0], [53.7, 481.0], [53.8, 482.0], [53.9, 483.0], [54.0, 483.0], [54.1, 484.0], [54.2, 484.0], [54.3, 485.0], [54.4, 486.0], [54.5, 486.0], [54.6, 487.0], [54.7, 487.0], [54.8, 488.0], [54.9, 488.0], [55.0, 489.0], [55.1, 490.0], [55.2, 490.0], [55.3, 491.0], [55.4, 491.0], [55.5, 492.0], [55.6, 493.0], [55.7, 494.0], [55.8, 494.0], [55.9, 495.0], [56.0, 496.0], [56.1, 496.0], [56.2, 497.0], [56.3, 498.0], [56.4, 499.0], [56.5, 499.0], [56.6, 500.0], [56.7, 501.0], [56.8, 502.0], [56.9, 503.0], [57.0, 503.0], [57.1, 504.0], [57.2, 505.0], [57.3, 505.0], [57.4, 506.0], [57.5, 506.0], [57.6, 507.0], [57.7, 508.0], [57.8, 509.0], [57.9, 509.0], [58.0, 510.0], [58.1, 511.0], [58.2, 511.0], [58.3, 512.0], [58.4, 513.0], [58.5, 513.0], [58.6, 514.0], [58.7, 515.0], [58.8, 515.0], [58.9, 516.0], [59.0, 517.0], [59.1, 517.0], [59.2, 518.0], [59.3, 518.0], [59.4, 519.0], [59.5, 520.0], [59.6, 521.0], [59.7, 521.0], [59.8, 522.0], [59.9, 523.0], [60.0, 523.0], [60.1, 524.0], [60.2, 524.0], [60.3, 525.0], [60.4, 525.0], [60.5, 526.0], [60.6, 526.0], [60.7, 527.0], [60.8, 527.0], [60.9, 528.0], [61.0, 529.0], [61.1, 529.0], [61.2, 529.0], [61.3, 530.0], [61.4, 531.0], [61.5, 532.0], [61.6, 532.0], [61.7, 533.0], [61.8, 533.0], [61.9, 534.0], [62.0, 535.0], [62.1, 535.0], [62.2, 536.0], [62.3, 536.0], [62.4, 537.0], [62.5, 537.0], [62.6, 538.0], [62.7, 538.0], [62.8, 539.0], [62.9, 540.0], [63.0, 540.0], [63.1, 541.0], [63.2, 541.0], [63.3, 542.0], [63.4, 542.0], [63.5, 543.0], [63.6, 544.0], [63.7, 544.0], [63.8, 544.0], [63.9, 545.0], [64.0, 545.0], [64.1, 546.0], [64.2, 546.0], [64.3, 546.0], [64.4, 547.0], [64.5, 548.0], [64.6, 548.0], [64.7, 549.0], [64.8, 549.0], [64.9, 550.0], [65.0, 550.0], [65.1, 551.0], [65.2, 551.0], [65.3, 552.0], [65.4, 552.0], [65.5, 553.0], [65.6, 553.0], [65.7, 554.0], [65.8, 554.0], [65.9, 555.0], [66.0, 555.0], [66.1, 556.0], [66.2, 556.0], [66.3, 557.0], [66.4, 557.0], [66.5, 558.0], [66.6, 558.0], [66.7, 559.0], [66.8, 559.0], [66.9, 559.0], [67.0, 560.0], [67.1, 560.0], [67.2, 561.0], [67.3, 561.0], [67.4, 562.0], [67.5, 562.0], [67.6, 563.0], [67.7, 563.0], [67.8, 564.0], [67.9, 564.0], [68.0, 565.0], [68.1, 565.0], [68.2, 566.0], [68.3, 566.0], [68.4, 567.0], [68.5, 567.0], [68.6, 567.0], [68.7, 568.0], [68.8, 568.0], [68.9, 568.0], [69.0, 569.0], [69.1, 569.0], [69.2, 570.0], [69.3, 570.0], [69.4, 571.0], [69.5, 571.0], [69.6, 572.0], [69.7, 572.0], [69.8, 572.0], [69.9, 573.0], [70.0, 573.0], [70.1, 574.0], [70.2, 574.0], [70.3, 575.0], [70.4, 575.0], [70.5, 575.0], [70.6, 576.0], [70.7, 576.0], [70.8, 577.0], [70.9, 577.0], [71.0, 578.0], [71.1, 578.0], [71.2, 579.0], [71.3, 579.0], [71.4, 579.0], [71.5, 580.0], [71.6, 580.0], [71.7, 581.0], [71.8, 581.0], [71.9, 582.0], [72.0, 582.0], [72.1, 582.0], [72.2, 583.0], [72.3, 583.0], [72.4, 584.0], [72.5, 584.0], [72.6, 584.0], [72.7, 585.0], [72.8, 585.0], [72.9, 586.0], [73.0, 587.0], [73.1, 587.0], [73.2, 587.0], [73.3, 588.0], [73.4, 588.0], [73.5, 589.0], [73.6, 589.0], [73.7, 590.0], [73.8, 590.0], [73.9, 590.0], [74.0, 591.0], [74.1, 591.0], [74.2, 591.0], [74.3, 592.0], [74.4, 593.0], [74.5, 593.0], [74.6, 594.0], [74.7, 594.0], [74.8, 594.0], [74.9, 595.0], [75.0, 595.0], [75.1, 596.0], [75.2, 596.0], [75.3, 597.0], [75.4, 597.0], [75.5, 598.0], [75.6, 598.0], [75.7, 599.0], [75.8, 599.0], [75.9, 600.0], [76.0, 601.0], [76.1, 601.0], [76.2, 602.0], [76.3, 602.0], [76.4, 603.0], [76.5, 603.0], [76.6, 604.0], [76.7, 604.0], [76.8, 605.0], [76.9, 605.0], [77.0, 606.0], [77.1, 606.0], [77.2, 607.0], [77.3, 607.0], [77.4, 608.0], [77.5, 608.0], [77.6, 609.0], [77.7, 609.0], [77.8, 609.0], [77.9, 610.0], [78.0, 610.0], [78.1, 611.0], [78.2, 611.0], [78.3, 612.0], [78.4, 612.0], [78.5, 613.0], [78.6, 613.0], [78.7, 614.0], [78.8, 614.0], [78.9, 615.0], [79.0, 615.0], [79.1, 616.0], [79.2, 616.0], [79.3, 617.0], [79.4, 617.0], [79.5, 618.0], [79.6, 618.0], [79.7, 619.0], [79.8, 620.0], [79.9, 620.0], [80.0, 621.0], [80.1, 621.0], [80.2, 621.0], [80.3, 622.0], [80.4, 623.0], [80.5, 623.0], [80.6, 624.0], [80.7, 624.0], [80.8, 625.0], [80.9, 625.0], [81.0, 626.0], [81.1, 626.0], [81.2, 627.0], [81.3, 627.0], [81.4, 628.0], [81.5, 628.0], [81.6, 629.0], [81.7, 630.0], [81.8, 630.0], [81.9, 631.0], [82.0, 632.0], [82.1, 632.0], [82.2, 633.0], [82.3, 634.0], [82.4, 634.0], [82.5, 634.0], [82.6, 635.0], [82.7, 635.0], [82.8, 636.0], [82.9, 637.0], [83.0, 638.0], [83.1, 639.0], [83.2, 639.0], [83.3, 640.0], [83.4, 641.0], [83.5, 642.0], [83.6, 642.0], [83.7, 643.0], [83.8, 644.0], [83.9, 645.0], [84.0, 646.0], [84.1, 647.0], [84.2, 647.0], [84.3, 648.0], [84.4, 649.0], [84.5, 649.0], [84.6, 650.0], [84.7, 650.0], [84.8, 651.0], [84.9, 652.0], [85.0, 653.0], [85.1, 653.0], [85.2, 654.0], [85.3, 655.0], [85.4, 656.0], [85.5, 657.0], [85.6, 657.0], [85.7, 659.0], [85.8, 660.0], [85.9, 662.0], [86.0, 663.0], [86.1, 664.0], [86.2, 664.0], [86.3, 665.0], [86.4, 666.0], [86.5, 667.0], [86.6, 668.0], [86.7, 669.0], [86.8, 669.0], [86.9, 670.0], [87.0, 671.0], [87.1, 672.0], [87.2, 673.0], [87.3, 674.0], [87.4, 675.0], [87.5, 676.0], [87.6, 678.0], [87.7, 679.0], [87.8, 680.0], [87.9, 681.0], [88.0, 682.0], [88.1, 683.0], [88.2, 684.0], [88.3, 685.0], [88.4, 686.0], [88.5, 688.0], [88.6, 689.0], [88.7, 690.0], [88.8, 691.0], [88.9, 692.0], [89.0, 693.0], [89.1, 694.0], [89.2, 695.0], [89.3, 695.0], [89.4, 696.0], [89.5, 697.0], [89.6, 697.0], [89.7, 698.0], [89.8, 699.0], [89.9, 700.0], [90.0, 701.0], [90.1, 702.0], [90.2, 702.0], [90.3, 703.0], [90.4, 704.0], [90.5, 705.0], [90.6, 705.0], [90.7, 706.0], [90.8, 707.0], [90.9, 708.0], [91.0, 709.0], [91.1, 711.0], [91.2, 712.0], [91.3, 713.0], [91.4, 714.0], [91.5, 715.0], [91.6, 715.0], [91.7, 717.0], [91.8, 718.0], [91.9, 719.0], [92.0, 720.0], [92.1, 722.0], [92.2, 724.0], [92.3, 725.0], [92.4, 726.0], [92.5, 728.0], [92.6, 730.0], [92.7, 731.0], [92.8, 733.0], [92.9, 734.0], [93.0, 736.0], [93.1, 737.0], [93.2, 738.0], [93.3, 740.0], [93.4, 740.0], [93.5, 742.0], [93.6, 743.0], [93.7, 744.0], [93.8, 746.0], [93.9, 748.0], [94.0, 749.0], [94.1, 750.0], [94.2, 752.0], [94.3, 752.0], [94.4, 754.0], [94.5, 755.0], [94.6, 757.0], [94.7, 758.0], [94.8, 761.0], [94.9, 763.0], [95.0, 765.0], [95.1, 768.0], [95.2, 772.0], [95.3, 775.0], [95.4, 778.0], [95.5, 782.0], [95.6, 787.0], [95.7, 793.0], [95.8, 798.0], [95.9, 800.0], [96.0, 803.0], [96.1, 808.0], [96.2, 812.0], [96.3, 814.0], [96.4, 817.0], [96.5, 820.0], [96.6, 823.0], [96.7, 825.0], [96.8, 828.0], [96.9, 831.0], [97.0, 833.0], [97.1, 837.0], [97.2, 840.0], [97.3, 844.0], [97.4, 845.0], [97.5, 848.0], [97.6, 850.0], [97.7, 851.0], [97.8, 853.0], [97.9, 856.0], [98.0, 859.0], [98.1, 862.0], [98.2, 864.0], [98.3, 871.0], [98.4, 873.0], [98.5, 877.0], [98.6, 879.0], [98.7, 882.0], [98.8, 886.0], [98.9, 889.0], [99.0, 898.0], [99.1, 905.0], [99.2, 918.0], [99.3, 928.0], [99.4, 935.0], [99.5, 939.0], [99.6, 942.0], [99.7, 947.0], [99.8, 956.0], [99.9, 960.0], [100.0, 1568.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 3160.0, "series": [{"data": [[0.0, 92.0], [300.0, 3160.0], [600.0, 1625.0], [700.0, 702.0], [1500.0, 2.0], [100.0, 188.0], [400.0, 2942.0], [200.0, 181.0], [800.0, 368.0], [900.0, 112.0], [500.0, 2243.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1500.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6581.0, "series": [{"data": [[0.0, 6581.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5032.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 2.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 42.27118644067805, "minX": 1.79684646E12, "maxY": 50.0, "series": [{"data": [[1.79684652E12, 50.0], [1.79684646E12, 42.27118644067805], [1.79684658E12, 49.651790790221725]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684658E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 80.97297297297298, "minX": 1.0, "maxY": 678.047619047619, "series": [{"data": [[2.0, 531.0], [3.0, 489.0], [4.0, 492.0], [5.0, 497.0], [6.0, 494.0], [7.0, 374.0], [8.0, 133.83333333333334], [9.0, 110.57142857142858], [10.0, 223.44444444444446], [11.0, 220.05882352941174], [12.0, 80.97297297297298], [13.0, 94.76190476190477], [14.0, 249.09090909090912], [15.0, 154.54166666666669], [16.0, 238.9], [17.0, 333.0], [18.0, 421.77777777777777], [19.0, 418.44444444444446], [20.0, 308.68421052631584], [21.0, 157.19230769230765], [22.0, 221.21428571428572], [23.0, 577.3], [24.0, 445.2857142857143], [25.0, 456.21052631578954], [26.0, 259.5185185185186], [27.0, 175.31250000000003], [28.0, 170.94444444444446], [29.0, 158.94594594594594], [30.0, 218.91666666666666], [31.0, 372.4736842105263], [32.0, 284.7777777777777], [33.0, 279.24], [34.0, 262.52000000000004], [35.0, 288.4230769230769], [36.0, 318.5], [37.0, 378.57142857142856], [38.0, 588.5714285714286], [39.0, 672.0555555555555], [40.0, 534.1363636363637], [41.0, 376.1851851851852], [42.0, 343.9166666666667], [43.0, 334.70588235294116], [44.0, 485.5], [45.0, 586.2307692307692], [46.0, 678.047619047619], [47.0, 525.4782608695654], [48.0, 416.68], [49.0, 422.7], [50.0, 509.50967144840445], [1.0, 529.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.520447696943386, 495.3841584158414]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 6022.916666666667, "minX": 1.79684646E12, "maxY": 823249.1333333333, "series": [{"data": [[1.79684652E12, 823249.1333333333], [1.79684646E12, 281829.6666666667], [1.79684658E12, 480136.61666666664]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684652E12, 17593.333333333332], [1.79684646E12, 6022.916666666667], [1.79684658E12, 10260.833333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684658E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 422.14479418886225, "minX": 1.79684646E12, "maxY": 536.3382603752113, "series": [{"data": [[1.79684652E12, 496.57161803713575], [1.79684646E12, 422.14479418886225], [1.79684658E12, 536.3382603752113]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684658E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 422.10460048426177, "minX": 1.79684646E12, "maxY": 536.3317225696412, "series": [{"data": [[1.79684652E12, 496.5477453580902], [1.79684646E12, 422.10460048426177], [1.79684658E12, 536.3317225696412]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684658E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79684646E12, "maxY": 6.954963680387426, "series": [{"data": [[1.79684652E12, 2.15550397877984], [1.79684646E12, 6.954963680387426], [1.79684658E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684658E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 24.0, "minX": 1.79684646E12, "maxY": 1568.0, "series": [{"data": [[1.79684652E12, 956.0], [1.79684646E12, 1568.0], [1.79684658E12, 987.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684652E12, 666.0], [1.79684646E12, 631.0], [1.79684658E12, 766.0999999999999]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684652E12, 853.6700000000001], [1.79684646E12, 862.6799999999998], [1.79684658E12, 945.81]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684652E12, 727.0], [1.79684646E12, 695.0], [1.79684658E12, 851.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684652E12, 300.0], [1.79684646E12, 24.0], [1.79684658E12, 266.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684652E12, 461.0], [1.79684646E12, 401.0], [1.79684658E12, 509.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684658E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 38.5, "minX": 32.0, "maxY": 933.0, "series": [{"data": [[32.0, 38.5], [52.0, 933.0], [54.0, 564.0], [58.0, 771.5], [61.0, 706.0], [71.0, 694.0], [68.0, 429.5], [74.0, 467.0], [75.0, 715.0], [73.0, 745.0], [77.0, 672.0], [79.0, 697.0], [83.0, 660.5], [81.0, 578.0], [82.0, 821.0], [86.0, 424.5], [85.0, 551.5], [87.0, 596.5], [90.0, 501.0], [91.0, 540.0], [89.0, 519.5], [88.0, 465.5], [95.0, 527.0], [92.0, 405.0], [98.0, 420.0], [99.0, 455.0], [96.0, 489.0], [97.0, 510.0], [100.0, 426.0], [101.0, 476.0], [102.0, 524.0], [103.0, 447.0], [104.0, 385.0], [106.0, 420.5], [105.0, 409.0], [107.0, 333.0], [109.0, 467.5], [110.0, 446.0], [111.0, 433.0], [112.0, 392.0], [114.0, 409.5], [115.0, 449.0], [113.0, 416.5], [116.0, 422.0], [118.0, 396.5], [117.0, 391.0], [119.0, 411.0], [121.0, 395.0], [122.0, 431.0], [127.0, 167.0], [124.0, 408.5], [126.0, 366.5], [134.0, 354.0], [128.0, 390.5], [137.0, 355.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 137.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 38.5, "minX": 32.0, "maxY": 933.0, "series": [{"data": [[32.0, 38.5], [52.0, 933.0], [54.0, 564.0], [58.0, 771.5], [61.0, 706.0], [71.0, 694.0], [68.0, 429.5], [74.0, 467.0], [75.0, 715.0], [73.0, 745.0], [77.0, 672.0], [79.0, 697.0], [83.0, 660.5], [81.0, 578.0], [82.0, 821.0], [86.0, 424.0], [85.0, 551.5], [87.0, 596.5], [90.0, 501.0], [91.0, 540.0], [89.0, 519.5], [88.0, 465.5], [95.0, 527.0], [92.0, 405.0], [98.0, 420.0], [99.0, 455.0], [96.0, 488.5], [97.0, 510.0], [100.0, 426.0], [101.0, 476.0], [102.0, 524.0], [103.0, 447.0], [104.0, 385.0], [106.0, 420.5], [105.0, 409.0], [107.0, 333.0], [109.0, 467.5], [110.0, 446.0], [111.0, 433.0], [112.0, 392.0], [114.0, 409.5], [115.0, 449.0], [113.0, 416.5], [116.0, 422.0], [118.0, 396.5], [117.0, 391.0], [119.0, 411.0], [121.0, 395.0], [122.0, 431.0], [127.0, 167.0], [124.0, 408.5], [126.0, 366.5], [134.0, 354.0], [128.0, 390.5], [137.0, 355.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 137.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 35.25, "minX": 1.79684646E12, "maxY": 100.53333333333333, "series": [{"data": [[1.79684652E12, 100.53333333333333], [1.79684646E12, 35.25], [1.79684658E12, 57.8]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684658E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 34.416666666666664, "minX": 1.79684646E12, "maxY": 100.53333333333333, "series": [{"data": [[1.79684652E12, 100.53333333333333], [1.79684646E12, 34.416666666666664], [1.79684658E12, 58.63333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684658E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 34.416666666666664, "minX": 1.79684646E12, "maxY": 100.53333333333333, "series": [{"data": [[1.79684652E12, 100.53333333333333], [1.79684646E12, 34.416666666666664], [1.79684658E12, 58.63333333333333]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684658E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 34.416666666666664, "minX": 1.79684646E12, "maxY": 100.53333333333333, "series": [{"data": [[1.79684652E12, 100.53333333333333], [1.79684646E12, 34.416666666666664], [1.79684658E12, 58.63333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684658E12, "title": "Total Transactions Per Second"}},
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

