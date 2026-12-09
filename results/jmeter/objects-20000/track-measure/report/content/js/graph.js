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
        data: {"result": {"minY": 55.0, "minX": 0.0, "maxY": 1410.0, "series": [{"data": [[0.0, 55.0], [0.1, 85.0], [0.2, 104.0], [0.3, 116.0], [0.4, 128.0], [0.5, 139.0], [0.6, 146.0], [0.7, 152.0], [0.8, 161.0], [0.9, 170.0], [1.0, 175.0], [1.1, 185.0], [1.2, 192.0], [1.3, 200.0], [1.4, 211.0], [1.5, 217.0], [1.6, 222.0], [1.7, 227.0], [1.8, 229.0], [1.9, 233.0], [2.0, 240.0], [2.1, 243.0], [2.2, 248.0], [2.3, 257.0], [2.4, 266.0], [2.5, 273.0], [2.6, 281.0], [2.7, 283.0], [2.8, 285.0], [2.9, 288.0], [3.0, 291.0], [3.1, 294.0], [3.2, 296.0], [3.3, 298.0], [3.4, 300.0], [3.5, 302.0], [3.6, 304.0], [3.7, 307.0], [3.8, 310.0], [3.9, 312.0], [4.0, 313.0], [4.1, 315.0], [4.2, 316.0], [4.3, 318.0], [4.4, 319.0], [4.5, 320.0], [4.6, 321.0], [4.7, 321.0], [4.8, 322.0], [4.9, 323.0], [5.0, 323.0], [5.1, 324.0], [5.2, 325.0], [5.3, 325.0], [5.4, 326.0], [5.5, 327.0], [5.6, 328.0], [5.7, 329.0], [5.8, 329.0], [5.9, 330.0], [6.0, 330.0], [6.1, 331.0], [6.2, 331.0], [6.3, 332.0], [6.4, 333.0], [6.5, 333.0], [6.6, 334.0], [6.7, 335.0], [6.8, 336.0], [6.9, 337.0], [7.0, 338.0], [7.1, 338.0], [7.2, 339.0], [7.3, 340.0], [7.4, 340.0], [7.5, 340.0], [7.6, 340.0], [7.7, 341.0], [7.8, 341.0], [7.9, 342.0], [8.0, 342.0], [8.1, 343.0], [8.2, 343.0], [8.3, 343.0], [8.4, 344.0], [8.5, 344.0], [8.6, 344.0], [8.7, 345.0], [8.8, 345.0], [8.9, 346.0], [9.0, 346.0], [9.1, 346.0], [9.2, 347.0], [9.3, 347.0], [9.4, 347.0], [9.5, 348.0], [9.6, 348.0], [9.7, 349.0], [9.8, 349.0], [9.9, 349.0], [10.0, 350.0], [10.1, 350.0], [10.2, 351.0], [10.3, 351.0], [10.4, 351.0], [10.5, 352.0], [10.6, 352.0], [10.7, 353.0], [10.8, 353.0], [10.9, 354.0], [11.0, 354.0], [11.1, 354.0], [11.2, 355.0], [11.3, 355.0], [11.4, 355.0], [11.5, 356.0], [11.6, 356.0], [11.7, 357.0], [11.8, 357.0], [11.9, 357.0], [12.0, 358.0], [12.1, 358.0], [12.2, 358.0], [12.3, 359.0], [12.4, 359.0], [12.5, 359.0], [12.6, 359.0], [12.7, 360.0], [12.8, 360.0], [12.9, 360.0], [13.0, 361.0], [13.1, 361.0], [13.2, 361.0], [13.3, 362.0], [13.4, 362.0], [13.5, 362.0], [13.6, 362.0], [13.7, 363.0], [13.8, 363.0], [13.9, 363.0], [14.0, 364.0], [14.1, 364.0], [14.2, 364.0], [14.3, 365.0], [14.4, 365.0], [14.5, 365.0], [14.6, 365.0], [14.7, 365.0], [14.8, 366.0], [14.9, 366.0], [15.0, 366.0], [15.1, 367.0], [15.2, 367.0], [15.3, 367.0], [15.4, 367.0], [15.5, 368.0], [15.6, 368.0], [15.7, 368.0], [15.8, 368.0], [15.9, 369.0], [16.0, 369.0], [16.1, 369.0], [16.2, 370.0], [16.3, 370.0], [16.4, 370.0], [16.5, 370.0], [16.6, 371.0], [16.7, 371.0], [16.8, 372.0], [16.9, 372.0], [17.0, 372.0], [17.1, 373.0], [17.2, 373.0], [17.3, 373.0], [17.4, 373.0], [17.5, 374.0], [17.6, 374.0], [17.7, 374.0], [17.8, 374.0], [17.9, 375.0], [18.0, 375.0], [18.1, 375.0], [18.2, 375.0], [18.3, 376.0], [18.4, 376.0], [18.5, 376.0], [18.6, 376.0], [18.7, 376.0], [18.8, 377.0], [18.9, 377.0], [19.0, 377.0], [19.1, 377.0], [19.2, 377.0], [19.3, 378.0], [19.4, 378.0], [19.5, 378.0], [19.6, 378.0], [19.7, 379.0], [19.8, 379.0], [19.9, 379.0], [20.0, 379.0], [20.1, 380.0], [20.2, 380.0], [20.3, 380.0], [20.4, 380.0], [20.5, 381.0], [20.6, 381.0], [20.7, 381.0], [20.8, 382.0], [20.9, 382.0], [21.0, 382.0], [21.1, 383.0], [21.2, 383.0], [21.3, 383.0], [21.4, 383.0], [21.5, 384.0], [21.6, 384.0], [21.7, 384.0], [21.8, 385.0], [21.9, 385.0], [22.0, 385.0], [22.1, 385.0], [22.2, 385.0], [22.3, 386.0], [22.4, 386.0], [22.5, 386.0], [22.6, 386.0], [22.7, 386.0], [22.8, 387.0], [22.9, 387.0], [23.0, 387.0], [23.1, 387.0], [23.2, 387.0], [23.3, 388.0], [23.4, 388.0], [23.5, 388.0], [23.6, 388.0], [23.7, 389.0], [23.8, 389.0], [23.9, 389.0], [24.0, 389.0], [24.1, 389.0], [24.2, 390.0], [24.3, 390.0], [24.4, 390.0], [24.5, 390.0], [24.6, 390.0], [24.7, 391.0], [24.8, 391.0], [24.9, 391.0], [25.0, 391.0], [25.1, 391.0], [25.2, 392.0], [25.3, 392.0], [25.4, 392.0], [25.5, 392.0], [25.6, 392.0], [25.7, 393.0], [25.8, 393.0], [25.9, 393.0], [26.0, 393.0], [26.1, 394.0], [26.2, 394.0], [26.3, 394.0], [26.4, 394.0], [26.5, 394.0], [26.6, 395.0], [26.7, 395.0], [26.8, 395.0], [26.9, 395.0], [27.0, 395.0], [27.1, 396.0], [27.2, 396.0], [27.3, 396.0], [27.4, 396.0], [27.5, 396.0], [27.6, 397.0], [27.7, 397.0], [27.8, 397.0], [27.9, 397.0], [28.0, 398.0], [28.1, 398.0], [28.2, 398.0], [28.3, 398.0], [28.4, 399.0], [28.5, 399.0], [28.6, 399.0], [28.7, 400.0], [28.8, 400.0], [28.9, 400.0], [29.0, 400.0], [29.1, 401.0], [29.2, 401.0], [29.3, 401.0], [29.4, 401.0], [29.5, 401.0], [29.6, 402.0], [29.7, 402.0], [29.8, 402.0], [29.9, 402.0], [30.0, 403.0], [30.1, 403.0], [30.2, 403.0], [30.3, 404.0], [30.4, 404.0], [30.5, 404.0], [30.6, 404.0], [30.7, 404.0], [30.8, 405.0], [30.9, 405.0], [31.0, 405.0], [31.1, 405.0], [31.2, 406.0], [31.3, 406.0], [31.4, 406.0], [31.5, 406.0], [31.6, 407.0], [31.7, 407.0], [31.8, 407.0], [31.9, 407.0], [32.0, 407.0], [32.1, 407.0], [32.2, 408.0], [32.3, 408.0], [32.4, 408.0], [32.5, 408.0], [32.6, 408.0], [32.7, 409.0], [32.8, 409.0], [32.9, 409.0], [33.0, 409.0], [33.1, 409.0], [33.2, 410.0], [33.3, 410.0], [33.4, 410.0], [33.5, 410.0], [33.6, 410.0], [33.7, 411.0], [33.8, 411.0], [33.9, 411.0], [34.0, 411.0], [34.1, 411.0], [34.2, 412.0], [34.3, 412.0], [34.4, 412.0], [34.5, 412.0], [34.6, 412.0], [34.7, 413.0], [34.8, 413.0], [34.9, 413.0], [35.0, 413.0], [35.1, 413.0], [35.2, 413.0], [35.3, 413.0], [35.4, 414.0], [35.5, 414.0], [35.6, 414.0], [35.7, 414.0], [35.8, 414.0], [35.9, 415.0], [36.0, 415.0], [36.1, 415.0], [36.2, 415.0], [36.3, 415.0], [36.4, 415.0], [36.5, 416.0], [36.6, 416.0], [36.7, 416.0], [36.8, 416.0], [36.9, 417.0], [37.0, 417.0], [37.1, 417.0], [37.2, 417.0], [37.3, 417.0], [37.4, 417.0], [37.5, 418.0], [37.6, 418.0], [37.7, 418.0], [37.8, 418.0], [37.9, 418.0], [38.0, 419.0], [38.1, 419.0], [38.2, 419.0], [38.3, 419.0], [38.4, 420.0], [38.5, 420.0], [38.6, 420.0], [38.7, 420.0], [38.8, 420.0], [38.9, 421.0], [39.0, 421.0], [39.1, 421.0], [39.2, 421.0], [39.3, 422.0], [39.4, 422.0], [39.5, 422.0], [39.6, 422.0], [39.7, 423.0], [39.8, 423.0], [39.9, 423.0], [40.0, 424.0], [40.1, 424.0], [40.2, 424.0], [40.3, 424.0], [40.4, 424.0], [40.5, 425.0], [40.6, 425.0], [40.7, 425.0], [40.8, 426.0], [40.9, 426.0], [41.0, 426.0], [41.1, 426.0], [41.2, 427.0], [41.3, 427.0], [41.4, 427.0], [41.5, 427.0], [41.6, 428.0], [41.7, 428.0], [41.8, 428.0], [41.9, 429.0], [42.0, 429.0], [42.1, 429.0], [42.2, 430.0], [42.3, 430.0], [42.4, 430.0], [42.5, 431.0], [42.6, 431.0], [42.7, 431.0], [42.8, 432.0], [42.9, 432.0], [43.0, 432.0], [43.1, 433.0], [43.2, 433.0], [43.3, 434.0], [43.4, 434.0], [43.5, 435.0], [43.6, 435.0], [43.7, 435.0], [43.8, 436.0], [43.9, 436.0], [44.0, 437.0], [44.1, 437.0], [44.2, 438.0], [44.3, 438.0], [44.4, 438.0], [44.5, 439.0], [44.6, 439.0], [44.7, 439.0], [44.8, 439.0], [44.9, 440.0], [45.0, 440.0], [45.1, 440.0], [45.2, 441.0], [45.3, 441.0], [45.4, 441.0], [45.5, 442.0], [45.6, 442.0], [45.7, 442.0], [45.8, 443.0], [45.9, 443.0], [46.0, 444.0], [46.1, 444.0], [46.2, 444.0], [46.3, 445.0], [46.4, 445.0], [46.5, 445.0], [46.6, 446.0], [46.7, 446.0], [46.8, 446.0], [46.9, 447.0], [47.0, 447.0], [47.1, 447.0], [47.2, 448.0], [47.3, 448.0], [47.4, 448.0], [47.5, 449.0], [47.6, 449.0], [47.7, 449.0], [47.8, 450.0], [47.9, 450.0], [48.0, 451.0], [48.1, 451.0], [48.2, 451.0], [48.3, 452.0], [48.4, 452.0], [48.5, 452.0], [48.6, 453.0], [48.7, 453.0], [48.8, 454.0], [48.9, 454.0], [49.0, 454.0], [49.1, 455.0], [49.2, 455.0], [49.3, 455.0], [49.4, 456.0], [49.5, 456.0], [49.6, 457.0], [49.7, 457.0], [49.8, 457.0], [49.9, 458.0], [50.0, 458.0], [50.1, 458.0], [50.2, 459.0], [50.3, 459.0], [50.4, 459.0], [50.5, 460.0], [50.6, 460.0], [50.7, 460.0], [50.8, 461.0], [50.9, 461.0], [51.0, 461.0], [51.1, 462.0], [51.2, 462.0], [51.3, 462.0], [51.4, 463.0], [51.5, 463.0], [51.6, 464.0], [51.7, 464.0], [51.8, 464.0], [51.9, 465.0], [52.0, 465.0], [52.1, 465.0], [52.2, 466.0], [52.3, 466.0], [52.4, 467.0], [52.5, 467.0], [52.6, 468.0], [52.7, 468.0], [52.8, 469.0], [52.9, 469.0], [53.0, 470.0], [53.1, 470.0], [53.2, 471.0], [53.3, 471.0], [53.4, 472.0], [53.5, 472.0], [53.6, 472.0], [53.7, 472.0], [53.8, 473.0], [53.9, 474.0], [54.0, 474.0], [54.1, 474.0], [54.2, 475.0], [54.3, 475.0], [54.4, 476.0], [54.5, 476.0], [54.6, 476.0], [54.7, 477.0], [54.8, 477.0], [54.9, 478.0], [55.0, 478.0], [55.1, 478.0], [55.2, 479.0], [55.3, 479.0], [55.4, 480.0], [55.5, 480.0], [55.6, 481.0], [55.7, 481.0], [55.8, 482.0], [55.9, 482.0], [56.0, 482.0], [56.1, 483.0], [56.2, 483.0], [56.3, 483.0], [56.4, 484.0], [56.5, 484.0], [56.6, 484.0], [56.7, 485.0], [56.8, 485.0], [56.9, 486.0], [57.0, 486.0], [57.1, 487.0], [57.2, 487.0], [57.3, 488.0], [57.4, 488.0], [57.5, 489.0], [57.6, 489.0], [57.7, 489.0], [57.8, 490.0], [57.9, 490.0], [58.0, 491.0], [58.1, 491.0], [58.2, 491.0], [58.3, 492.0], [58.4, 492.0], [58.5, 493.0], [58.6, 493.0], [58.7, 494.0], [58.8, 494.0], [58.9, 494.0], [59.0, 495.0], [59.1, 495.0], [59.2, 495.0], [59.3, 496.0], [59.4, 496.0], [59.5, 497.0], [59.6, 497.0], [59.7, 498.0], [59.8, 498.0], [59.9, 498.0], [60.0, 499.0], [60.1, 500.0], [60.2, 500.0], [60.3, 501.0], [60.4, 501.0], [60.5, 502.0], [60.6, 502.0], [60.7, 502.0], [60.8, 503.0], [60.9, 503.0], [61.0, 503.0], [61.1, 504.0], [61.2, 504.0], [61.3, 505.0], [61.4, 505.0], [61.5, 505.0], [61.6, 506.0], [61.7, 506.0], [61.8, 507.0], [61.9, 507.0], [62.0, 508.0], [62.1, 508.0], [62.2, 509.0], [62.3, 509.0], [62.4, 510.0], [62.5, 510.0], [62.6, 511.0], [62.7, 511.0], [62.8, 512.0], [62.9, 512.0], [63.0, 512.0], [63.1, 513.0], [63.2, 514.0], [63.3, 514.0], [63.4, 514.0], [63.5, 514.0], [63.6, 515.0], [63.7, 515.0], [63.8, 516.0], [63.9, 516.0], [64.0, 517.0], [64.1, 517.0], [64.2, 517.0], [64.3, 518.0], [64.4, 518.0], [64.5, 518.0], [64.6, 519.0], [64.7, 519.0], [64.8, 520.0], [64.9, 520.0], [65.0, 521.0], [65.1, 521.0], [65.2, 522.0], [65.3, 523.0], [65.4, 524.0], [65.5, 524.0], [65.6, 525.0], [65.7, 525.0], [65.8, 526.0], [65.9, 527.0], [66.0, 527.0], [66.1, 528.0], [66.2, 528.0], [66.3, 529.0], [66.4, 530.0], [66.5, 530.0], [66.6, 531.0], [66.7, 531.0], [66.8, 532.0], [66.9, 533.0], [67.0, 533.0], [67.1, 534.0], [67.2, 534.0], [67.3, 534.0], [67.4, 535.0], [67.5, 536.0], [67.6, 536.0], [67.7, 537.0], [67.8, 537.0], [67.9, 538.0], [68.0, 539.0], [68.1, 539.0], [68.2, 540.0], [68.3, 540.0], [68.4, 541.0], [68.5, 542.0], [68.6, 542.0], [68.7, 543.0], [68.8, 543.0], [68.9, 544.0], [69.0, 545.0], [69.1, 546.0], [69.2, 546.0], [69.3, 547.0], [69.4, 547.0], [69.5, 548.0], [69.6, 549.0], [69.7, 549.0], [69.8, 550.0], [69.9, 550.0], [70.0, 550.0], [70.1, 551.0], [70.2, 551.0], [70.3, 552.0], [70.4, 552.0], [70.5, 553.0], [70.6, 553.0], [70.7, 554.0], [70.8, 554.0], [70.9, 554.0], [71.0, 555.0], [71.1, 556.0], [71.2, 556.0], [71.3, 556.0], [71.4, 557.0], [71.5, 558.0], [71.6, 558.0], [71.7, 559.0], [71.8, 559.0], [71.9, 559.0], [72.0, 560.0], [72.1, 560.0], [72.2, 561.0], [72.3, 562.0], [72.4, 562.0], [72.5, 563.0], [72.6, 564.0], [72.7, 564.0], [72.8, 565.0], [72.9, 566.0], [73.0, 566.0], [73.1, 567.0], [73.2, 567.0], [73.3, 568.0], [73.4, 568.0], [73.5, 569.0], [73.6, 570.0], [73.7, 571.0], [73.8, 571.0], [73.9, 572.0], [74.0, 573.0], [74.1, 574.0], [74.2, 574.0], [74.3, 575.0], [74.4, 575.0], [74.5, 576.0], [74.6, 577.0], [74.7, 578.0], [74.8, 578.0], [74.9, 579.0], [75.0, 579.0], [75.1, 579.0], [75.2, 580.0], [75.3, 581.0], [75.4, 582.0], [75.5, 582.0], [75.6, 583.0], [75.7, 583.0], [75.8, 584.0], [75.9, 584.0], [76.0, 585.0], [76.1, 586.0], [76.2, 586.0], [76.3, 587.0], [76.4, 587.0], [76.5, 588.0], [76.6, 588.0], [76.7, 589.0], [76.8, 589.0], [76.9, 589.0], [77.0, 591.0], [77.1, 591.0], [77.2, 592.0], [77.3, 592.0], [77.4, 593.0], [77.5, 594.0], [77.6, 595.0], [77.7, 596.0], [77.8, 597.0], [77.9, 598.0], [78.0, 599.0], [78.1, 600.0], [78.2, 601.0], [78.3, 601.0], [78.4, 602.0], [78.5, 603.0], [78.6, 604.0], [78.7, 604.0], [78.8, 605.0], [78.9, 606.0], [79.0, 606.0], [79.1, 607.0], [79.2, 608.0], [79.3, 608.0], [79.4, 610.0], [79.5, 610.0], [79.6, 611.0], [79.7, 612.0], [79.8, 613.0], [79.9, 614.0], [80.0, 615.0], [80.1, 616.0], [80.2, 617.0], [80.3, 618.0], [80.4, 620.0], [80.5, 621.0], [80.6, 621.0], [80.7, 622.0], [80.8, 623.0], [80.9, 624.0], [81.0, 625.0], [81.1, 626.0], [81.2, 627.0], [81.3, 628.0], [81.4, 629.0], [81.5, 630.0], [81.6, 631.0], [81.7, 633.0], [81.8, 633.0], [81.9, 634.0], [82.0, 635.0], [82.1, 637.0], [82.2, 638.0], [82.3, 640.0], [82.4, 640.0], [82.5, 642.0], [82.6, 643.0], [82.7, 644.0], [82.8, 646.0], [82.9, 647.0], [83.0, 649.0], [83.1, 650.0], [83.2, 651.0], [83.3, 653.0], [83.4, 654.0], [83.5, 657.0], [83.6, 658.0], [83.7, 659.0], [83.8, 662.0], [83.9, 663.0], [84.0, 664.0], [84.1, 666.0], [84.2, 667.0], [84.3, 668.0], [84.4, 670.0], [84.5, 671.0], [84.6, 672.0], [84.7, 675.0], [84.8, 677.0], [84.9, 679.0], [85.0, 679.0], [85.1, 681.0], [85.2, 682.0], [85.3, 684.0], [85.4, 685.0], [85.5, 686.0], [85.6, 688.0], [85.7, 689.0], [85.8, 691.0], [85.9, 692.0], [86.0, 693.0], [86.1, 694.0], [86.2, 696.0], [86.3, 697.0], [86.4, 698.0], [86.5, 699.0], [86.6, 700.0], [86.7, 701.0], [86.8, 702.0], [86.9, 703.0], [87.0, 705.0], [87.1, 707.0], [87.2, 708.0], [87.3, 710.0], [87.4, 711.0], [87.5, 712.0], [87.6, 714.0], [87.7, 715.0], [87.8, 717.0], [87.9, 718.0], [88.0, 719.0], [88.1, 720.0], [88.2, 722.0], [88.3, 723.0], [88.4, 724.0], [88.5, 726.0], [88.6, 726.0], [88.7, 727.0], [88.8, 728.0], [88.9, 729.0], [89.0, 731.0], [89.1, 733.0], [89.2, 735.0], [89.3, 736.0], [89.4, 737.0], [89.5, 739.0], [89.6, 740.0], [89.7, 741.0], [89.8, 743.0], [89.9, 745.0], [90.0, 746.0], [90.1, 747.0], [90.2, 748.0], [90.3, 749.0], [90.4, 750.0], [90.5, 751.0], [90.6, 753.0], [90.7, 754.0], [90.8, 755.0], [90.9, 756.0], [91.0, 757.0], [91.1, 758.0], [91.2, 759.0], [91.3, 760.0], [91.4, 762.0], [91.5, 763.0], [91.6, 764.0], [91.7, 765.0], [91.8, 766.0], [91.9, 767.0], [92.0, 768.0], [92.1, 769.0], [92.2, 770.0], [92.3, 771.0], [92.4, 773.0], [92.5, 775.0], [92.6, 776.0], [92.7, 778.0], [92.8, 780.0], [92.9, 782.0], [93.0, 783.0], [93.1, 785.0], [93.2, 786.0], [93.3, 787.0], [93.4, 789.0], [93.5, 791.0], [93.6, 792.0], [93.7, 794.0], [93.8, 796.0], [93.9, 798.0], [94.0, 799.0], [94.1, 801.0], [94.2, 803.0], [94.3, 804.0], [94.4, 806.0], [94.5, 807.0], [94.6, 809.0], [94.7, 810.0], [94.8, 812.0], [94.9, 813.0], [95.0, 814.0], [95.1, 816.0], [95.2, 817.0], [95.3, 818.0], [95.4, 820.0], [95.5, 822.0], [95.6, 823.0], [95.7, 825.0], [95.8, 826.0], [95.9, 828.0], [96.0, 829.0], [96.1, 831.0], [96.2, 832.0], [96.3, 834.0], [96.4, 836.0], [96.5, 838.0], [96.6, 841.0], [96.7, 844.0], [96.8, 847.0], [96.9, 850.0], [97.0, 854.0], [97.1, 858.0], [97.2, 861.0], [97.3, 863.0], [97.4, 865.0], [97.5, 867.0], [97.6, 868.0], [97.7, 871.0], [97.8, 877.0], [97.9, 885.0], [98.0, 889.0], [98.1, 894.0], [98.2, 906.0], [98.3, 910.0], [98.4, 919.0], [98.5, 921.0], [98.6, 927.0], [98.7, 931.0], [98.8, 937.0], [98.9, 944.0], [99.0, 947.0], [99.1, 950.0], [99.2, 953.0], [99.3, 962.0], [99.4, 968.0], [99.5, 977.0], [99.6, 997.0], [99.7, 1011.0], [99.8, 1029.0], [99.9, 1053.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 3625.0, "series": [{"data": [[0.0, 16.0], [600.0, 979.0], [700.0, 863.0], [200.0, 242.0], [800.0, 477.0], [900.0, 168.0], [1000.0, 41.0], [300.0, 2923.0], [1200.0, 3.0], [1400.0, 1.0], [100.0, 133.0], [400.0, 3625.0], [500.0, 2077.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1400.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 4586.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6962.0, "series": [{"data": [[0.0, 6962.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4586.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 43.77988531098367, "minX": 1.7968416E12, "maxY": 50.0, "series": [{"data": [[1.79684172E12, 49.61417322834647], [1.7968416E12, 43.77988531098367], [1.79684166E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684172E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 160.83333333333331, "minX": 1.0, "maxY": 1058.0, "series": [{"data": [[2.0, 1053.0], [3.0, 1047.0], [4.0, 1040.0], [5.0, 1034.0], [6.0, 1029.0], [7.0, 775.0], [8.0, 575.8333333333333], [9.0, 291.24999999999994], [10.0, 160.83333333333331], [11.0, 178.69230769230768], [12.0, 277.8], [13.0, 225.84615384615384], [14.0, 318.55555555555554], [15.0, 321.57142857142856], [16.0, 223.22222222222223], [17.0, 287.8571428571429], [18.0, 298.1818181818182], [19.0, 366.59999999999997], [20.0, 359.70588235294116], [21.0, 274.68], [22.0, 172.0689655172414], [23.0, 242.05882352941177], [24.0, 275.8571428571429], [25.0, 335.28571428571433], [26.0, 312.5882352941176], [27.0, 367.75], [28.0, 330.95833333333326], [29.0, 273.41666666666663], [30.0, 248.83333333333334], [31.0, 368.9047619047619], [32.0, 315.37500000000006], [33.0, 332.16666666666663], [34.0, 412.00000000000006], [35.0, 364.55999999999995], [36.0, 323.91666666666663], [37.0, 325.70833333333337], [38.0, 304.44444444444446], [39.0, 324.38095238095235], [40.0, 407.36363636363643], [41.0, 479.1818181818182], [42.0, 449.2857142857143], [43.0, 387.2692307692307], [44.0, 380.90909090909093], [45.0, 413.0434782608695], [46.0, 441.73333333333335], [47.0, 527.0], [48.0, 561.0833333333333], [49.0, 476.4761904761904], [50.0, 510.6095795043153], [1.0, 1058.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.67284378247316, 499.547194319363]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 6612.083333333333, "minX": 1.7968416E12, "maxY": 833338.55, "series": [{"data": [[1.79684172E12, 433322.48333333334], [1.7968416E12, 309401.76666666666], [1.79684166E12, 833338.55]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79684172E12, 9260.416666666666], [1.7968416E12, 6612.083333333333], [1.79684166E12, 17809.166666666668]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684172E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 465.4075871195413, "minX": 1.7968416E12, "maxY": 537.6875590551189, "series": [{"data": [[1.79684172E12, 537.6875590551189], [1.7968416E12, 465.4075871195413], [1.79684166E12, 492.3901080904034]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684172E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 465.3709748566384, "minX": 1.7968416E12, "maxY": 537.6844094488183, "series": [{"data": [[1.79684172E12, 537.6844094488183], [1.7968416E12, 465.3709748566384], [1.79684166E12, 492.3696364231897]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684172E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968416E12, "maxY": 6.150419056021156, "series": [{"data": [[1.79684172E12, 0.0], [1.7968416E12, 6.150419056021156], [1.79684166E12, 2.091713069112344]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684172E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 55.0, "minX": 1.7968416E12, "maxY": 1410.0, "series": [{"data": [[1.79684172E12, 1073.0], [1.7968416E12, 1410.0], [1.79684166E12, 1039.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79684172E12, 765.0], [1.7968416E12, 733.2], [1.79684166E12, 728.3000000000002]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79684172E12, 1000.2399999999998], [1.7968416E12, 964.0], [1.79684166E12, 895.8600000000006]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79684172E12, 819.0], [1.7968416E12, 839.0], [1.79684166E12, 804.6499999999996]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79684172E12, 289.0], [1.7968416E12, 55.0], [1.79684166E12, 289.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79684172E12, 517.0], [1.7968416E12, 429.0], [1.79684166E12, 448.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684172E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 143.0, "minX": 3.0, "maxY": 924.0, "series": [{"data": [[3.0, 233.0], [25.0, 924.0], [48.0, 793.0], [51.0, 701.0], [55.0, 811.0], [59.0, 744.0], [60.0, 143.0], [61.0, 179.0], [63.0, 524.0], [62.0, 693.5], [65.0, 750.0], [67.0, 603.0], [64.0, 762.0], [71.0, 735.0], [70.0, 392.0], [68.0, 712.0], [73.0, 759.0], [75.0, 464.0], [76.0, 555.0], [78.0, 718.0], [77.0, 697.0], [81.0, 478.0], [85.0, 519.0], [86.0, 513.0], [87.0, 534.5], [91.0, 476.0], [90.0, 437.0], [89.0, 516.0], [92.0, 517.0], [94.0, 553.0], [93.0, 439.0], [99.0, 398.0], [98.0, 511.5], [97.0, 596.5], [96.0, 405.5], [101.0, 457.0], [100.0, 486.0], [103.0, 462.5], [102.0, 511.5], [107.0, 426.0], [105.0, 514.0], [106.0, 470.5], [104.0, 556.0], [109.0, 332.5], [110.0, 481.5], [111.0, 409.0], [108.0, 430.0], [112.0, 452.0], [113.0, 439.0], [114.0, 429.0], [117.0, 407.0], [116.0, 418.0], [119.0, 413.0], [118.0, 416.5], [120.0, 418.0], [123.0, 369.5], [121.0, 386.0], [124.0, 389.0], [133.0, 367.0], [129.0, 387.0], [128.0, 375.0], [137.0, 370.0], [140.0, 365.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 140.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 142.5, "minX": 3.0, "maxY": 924.0, "series": [{"data": [[3.0, 233.0], [25.0, 924.0], [48.0, 793.0], [51.0, 701.0], [55.0, 811.0], [59.0, 744.0], [60.0, 142.5], [61.0, 178.0], [63.0, 524.0], [62.0, 693.5], [65.0, 750.0], [67.0, 603.0], [64.0, 762.0], [71.0, 735.0], [70.0, 392.0], [68.0, 712.0], [73.0, 759.0], [75.0, 464.0], [76.0, 555.0], [78.0, 718.0], [77.0, 697.0], [81.0, 478.0], [85.0, 519.0], [86.0, 513.0], [87.0, 534.5], [91.0, 476.0], [90.0, 437.0], [89.0, 516.0], [92.0, 517.0], [94.0, 553.0], [93.0, 439.0], [99.0, 398.0], [98.0, 511.5], [97.0, 596.5], [96.0, 405.5], [101.0, 457.0], [100.0, 486.0], [103.0, 462.5], [102.0, 511.5], [107.0, 426.0], [105.0, 514.0], [106.0, 470.5], [104.0, 556.0], [109.0, 332.5], [110.0, 481.5], [111.0, 409.0], [108.0, 430.0], [112.0, 451.5], [113.0, 439.0], [114.0, 429.0], [117.0, 407.0], [116.0, 418.0], [119.0, 413.0], [118.0, 416.5], [120.0, 418.0], [123.0, 369.5], [121.0, 386.0], [124.0, 389.0], [133.0, 367.0], [129.0, 387.0], [128.0, 375.0], [137.0, 370.0], [140.0, 365.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 140.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 38.61666666666667, "minX": 1.7968416E12, "maxY": 101.75, "series": [{"data": [[1.79684172E12, 52.1], [1.7968416E12, 38.61666666666667], [1.79684166E12, 101.75]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684172E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 37.78333333333333, "minX": 1.7968416E12, "maxY": 101.76666666666667, "series": [{"data": [[1.79684172E12, 52.916666666666664], [1.7968416E12, 37.78333333333333], [1.79684166E12, 101.76666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684172E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 37.78333333333333, "minX": 1.7968416E12, "maxY": 101.76666666666667, "series": [{"data": [[1.79684172E12, 52.916666666666664], [1.7968416E12, 37.78333333333333], [1.79684166E12, 101.76666666666667]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684172E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 37.78333333333333, "minX": 1.7968416E12, "maxY": 101.76666666666667, "series": [{"data": [[1.79684172E12, 52.916666666666664], [1.7968416E12, 37.78333333333333], [1.79684166E12, 101.76666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684172E12, "title": "Total Transactions Per Second"}},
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

